'use server';

import { del } from "@vercel/blob";
import { connectToDatabase } from "@/database/mongoose";
import { CreateBook, TextSegment } from "@/types";
import { generateSlug, serializeData } from "../utils";
import Book from "@/database/models/book.model";
import BookSegment from "@/database/models/bookSegment.model";


export const getAllBooks = async () => {
    try {
        await connectToDatabase();

        const books = await Book.find().sort({createdAt: -1}).lean();
        return { success: true, data: books };
    } catch (error) {
        console.error("Error fetching books:", error);
        return {
            success: false,
            error: error ,
        };
    }
}

export const checkBookExists = async (title: string) => {
    try {
        await connectToDatabase();

        const slug = generateSlug(title);

        const existingBook = await Book.findOne({slug}).lean();

        if (existingBook){
            return { exists: true, book: serializeData(existingBook) };
        }

        return { exists: false };
    } catch (error) {
        console.error("Error checking book existence:", error);
        return {
            exists: false,
            success: false,
            error: error instanceof Error ? error.message : "Failed to check whether the book already exists.",
        };
    }
}

export const createBook = async (data: CreateBook) => {
    try {
        await connectToDatabase();

        const slug = generateSlug(data.title);

        const existingBook = await Book.findOne({slug}).lean();

        if (existingBook){
            return { success: true, data: serializeData(existingBook),alreadyExists: true };
        }

        // Todo : check subscription limits before creating book.

        const book = await Book.create({...data, slug, totalSegments: 0});

        return { success: true, data: serializeData(book) };
        
    } catch (error) {
        console.error("Error creating book:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Failed to create book.",
        };
    }
}

export const cleanupUploadedBlobs = async (blobUrlsOrPathnames: string[]) => {
    const blobsToDelete = [...new Set(blobUrlsOrPathnames.filter(Boolean))];

    if (blobsToDelete.length === 0) {
        return { success: true };
    }

    try {
        await del(blobsToDelete);
        return { success: true };
    } catch (error) {
        console.error("Error cleaning up uploaded blobs:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Failed to clean up uploaded blobs.",
        };
    }
}

export const saveBookSegments = async (bookId: string, clerkId: string, segments: TextSegment[]) => {
    try {
        await connectToDatabase();

        console.log('saving BookSegments...')

        if (!clerkId) {
            throw new Error('Cannot save book segments without a Clerk user id.');
        }

        const segmentsToInsert = segments.map(({text, segmentIndex,pageNumber, wordCount}) => ({
            clerkId, bookId, content: text, segmentIndex, pageNumber, wordCount
        }))

        await BookSegment.insertMany(segmentsToInsert);
        await Book.findByIdAndUpdate(bookId, { totalSegments: segments.length });

        console.log('BookSegments saved successfully.');

        return { success: true, data:{segmentsCreated: segments.length} };
        
    } catch (error) {
        console.error('Error saving book segments:', error);

        await BookSegment.deleteMany({ bookId });
        await Book.findByIdAndDelete(bookId);
        console.log('Rolled back book creation due to segment saving failure.');

        return {
            success: false,
            error: error instanceof Error ? error.message : "Failed to save book segments.",
        };
    }
}
