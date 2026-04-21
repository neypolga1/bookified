'use client'

import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { UploadSchema, UploadFormData } from '@/lib/zod'
import { LoadingOverlay } from './LoadingOverlay'
import { Button } from './ui/button'

interface Voice {
  id: string
  name: string
  description: string
  gender: 'male' | 'female'
}

const voices: Voice[] = [
  {
    id: 'dave',
    name: 'Dave',
    description: 'Young male, British-Essex, casual & conversational',
    gender: 'male',
  },
  {
    id: 'daniel',
    name: 'Daniel',
    description: 'Middle-aged male, British, authoritative but warm',
    gender: 'male',
  },
  {
    id: 'chris',
    name: 'Chris',
    description: 'Male, casual & easy-going',
    gender: 'male',
  },
  {
    id: 'rachel',
    name: 'Rachel',
    description: 'Young female, American, calm & clear',
    gender: 'female',
  },
  {
    id: 'sarah',
    name: 'Sarah',
    description: 'Young female, American, soft & approachable',
    gender: 'female',
  },
]

const UploadForm = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [pdfFileName, setPdfFileName] = useState<string | null>(null)
  const [coverFileName, setCoverFileName] = useState<string | null>(null)
  const pdfInputRef = useRef<HTMLInputElement>(null)
  const coverInputRef = useRef<HTMLInputElement>(null)

  const form = useForm<UploadFormData>({
    resolver: zodResolver(UploadSchema),
    mode: 'onChange',
    defaultValues: {
      pdfFile: undefined as unknown as File,
      coverImage: null,
      title: '',
      author: '',
      voiceId: '',
    },
  })

  const handlePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPdfFileName(file.name)
      form.setValue('pdfFile', file)
      form.trigger('pdfFile')
    }
  }

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setCoverFileName(file.name)
      form.setValue('coverImage', file)
      form.trigger('coverImage')
    }
  }

  const removePdf = (e: React.MouseEvent) => {
    e.stopPropagation()
    setPdfFileName(null)
    form.resetField('pdfFile')
    if (pdfInputRef.current) {
      pdfInputRef.current.value = ''
    }
  }

  const removeCover = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCoverFileName(null)
    form.setValue('coverImage', null)
    if (coverInputRef.current) {
      coverInputRef.current.value = ''
    }
  }

  const onSubmit = async (data: UploadFormData) => {
    try {
      setIsLoading(true)
      console.log('Form data:', data)
      // TODO: Implement actual file upload and book creation
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setIsLoading(false)
    } catch (error) {
      console.error('Error submitting form:', error)
      setIsLoading(false)
    }
  }

  const handleSubmit = form.handleSubmit(onSubmit)

  const maleVoices = voices.filter((v) => v.gender === 'male')
  const femaleVoices = voices.filter((v) => v.gender === 'female')

  return (
    <>
      <LoadingOverlay isLoading={isLoading} />
      <div className="new-book-wrapper">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* PDF File Upload */}
          <div>
            <label className="form-label">Book PDF File</label>
            <input
              ref={pdfInputRef}
              type="file"
              accept=".pdf"
              onChange={handlePdfChange}
              className="hidden"
              required
            />
            <div
              onClick={() => !pdfFileName && pdfInputRef.current?.click()}
              className={`upload-dropzone ${pdfFileName ? 'upload-dropzone-uploaded' : ''}`}
            >
              {!pdfFileName ? (
                <>
                  <Upload className="upload-dropzone-icon" />
                  <p className="upload-dropzone-text">Click to upload PDF</p>
                  <p className="upload-dropzone-hint">PDF file (max 50MB)</p>
                </>
              ) : (
                <div className="flex items-center justify-between w-full px-4">
                  <span className="text-lg font-medium">{pdfFileName}</span>
                  <button
                    type="button"
                    onClick={removePdf}
                    className="upload-dropzone-remove"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
            {form.formState.errors.pdfFile && (
              <p className="text-red-500 text-sm mt-2">
                {form.formState.errors.pdfFile.message}
              </p>
            )}
          </div>

          {/* Cover Image Upload */}
          <div>
            <label className="form-label">Cover Image (Optional)</label>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleCoverChange}
              className="hidden"
            />
            <div
              onClick={() => !coverFileName && coverInputRef.current?.click()}
              className={`upload-dropzone ${coverFileName ? 'upload-dropzone-uploaded' : ''}`}
            >
              {!coverFileName ? (
                <>
                  <ImageIcon className="upload-dropzone-icon" />
                  <p className="upload-dropzone-text">Click to upload cover image</p>
                  <p className="upload-dropzone-hint">
                    Leave empty to auto-generate from PDF
                  </p>
                </>
              ) : (
                <div className="flex items-center justify-between w-full px-4">
                  <span className="text-lg font-medium">{coverFileName}</span>
                  <button
                    type="button"
                    onClick={removeCover}
                    className="upload-dropzone-remove"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
            {form.formState.errors.coverImage && (
              <p className="text-red-500 text-sm mt-2">
                {form.formState.errors.coverImage.message}
              </p>
            )}
          </div>

          {/* Title Input */}
          <div>
            <label className="form-label">Title</label>
            <input
              type="text"
              placeholder="ex: Rich Dad Poor Dad"
              className="form-input"
              {...form.register('title')}
            />
            {form.formState.errors.title && (
              <p className="text-red-500 text-sm mt-2">
                {form.formState.errors.title.message}
              </p>
            )}
          </div>

          {/* Author Input */}
          <div>
            <label className="form-label">Author Name</label>
            <input
              type="text"
              placeholder="ex: Robert Kiyosaki"
              className="form-input"
              {...form.register('author')}
            />
            {form.formState.errors.author && (
              <p className="text-red-500 text-sm mt-2">
                {form.formState.errors.author.message}
              </p>
            )}
          </div>

          {/* Voice Selector */}
          <div>
            <label className="form-label">Choose Assistant Voice</label>

            {/* Male Voices */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                Male Voices
              </h3>
              <div className="voice-selector-options">
                {maleVoices.map((voice) => (
                  <label
                    key={voice.id}
                    className={`voice-selector-option ${
                      form.watch('voiceId') === voice.id
                        ? 'voice-selector-option-selected'
                        : 'voice-selector-option-default'
                    }`}
                  >
                    <input
                      type="radio"
                      value={voice.id}
                      {...form.register('voiceId')}
                      className="hidden"
                    />
                    <div className="flex flex-col">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {voice.name}
                      </span>
                      <span className="text-sm text-[var(--text-secondary)]">
                        {voice.description}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Female Voices */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                Female Voices
              </h3>
              <div className="voice-selector-options">
                {femaleVoices.map((voice) => (
                  <label
                    key={voice.id}
                    className={`voice-selector-option ${
                      form.watch('voiceId') === voice.id
                        ? 'voice-selector-option-selected'
                        : 'voice-selector-option-default'
                    }`}
                  >
                    <input
                      type="radio"
                      value={voice.id}
                      {...form.register('voiceId')}
                      className="hidden"
                    />
                    <div className="flex flex-col">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {voice.name}
                      </span>
                      <span className="text-sm text-[var(--text-secondary)]">
                        {voice.description}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {form.formState.errors.voiceId && (
              <p className="text-red-500 text-sm mt-2">
                {form.formState.errors.voiceId.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!form.formState.isValid || isLoading}
            className="form-btn disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Begin Synthesis
          </button>
        </form>
      </div>
    </>
  )
}

export default UploadForm