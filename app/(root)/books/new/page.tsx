import UploadForm from "@/components/UploadForm"


const Page = () => {
  return (
   <main className="wrapper page-container">
    <div className="mx-auto max-w-180 space-y-10">
        <section className="flex flex-col items-center gap-5">
            <h1 className="page-title-xl">Add a New Book</h1>
            <p className="subtitle">Upload a PDF to generate your interactive interview</p>
        </section>
        <UploadForm />
    </div>
   </main>
  )
}

export default Page