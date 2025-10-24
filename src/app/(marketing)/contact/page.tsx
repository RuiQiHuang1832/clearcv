export default function Contact() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-20 space-y-8">
      <header className="text-center space-y-3">
        <h1 className="text-4xl font-bold">Contact</h1>
        <p className="text-sm text-muted-foreground">Get in touch.</p>
      </header>

      <div className="space-y-5 text-muted-foreground leading-relaxed">
        <p>Have questions, feedback, or want to report a bug? I’d love to hear from you.</p>

        <p>
          ClearCV is built and maintained by a single developer. If you run into issues, have
          feature ideas, or just want to say hi, feel free to reach out directly.
        </p>

        <p>
          I try to respond to every message personally. Thanks for supporting independent projects
          like ClearCV!
        </p>
        <div className="space-y-2">
          <p className="font-medium text-foreground">📬 Email</p>
          <a href="mailto:huangben32@gmail.com" className="text-primary hover:underline">
            huangben32@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
