export const metadata = {
  title: 'App Stack Builder | DefineUrStack',
  description: 'Select your mobile app stack and architecture to generate a production blueprint.',
}

export default function AppBuilderPage() {
  return (
    <main className="container mx-auto max-w-7xl 2xl:max-w-[1600px] py-8 md:py-12 px-4 md:px-6 lg:px-8 space-y-8 md:space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight lg:text-5xl">
          App Builder Blank Canvas
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          The app builder is ready for a new layout.
        </p>
      </div>
    </main>
  )
}
