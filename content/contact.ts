export type Audience = "brand" | "creator";

export type FormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "handle" | "website" | "message";
  required: boolean;
  autoComplete?: string;
  placeholder?: string;
  /** Shown when a required field is empty or a value can't be used. */
  error?: string;
};

export type AudienceForm = {
  tab: string;
  /** The audience as a word inside a sentence: "Hello, I'm a brand". */
  word: string;
  /** Photo for the photo-card chooser. */
  image: string;
  title: string;
  intro: string;
  submitLabel: string;
  /** Subject line of the email OTB receives. */
  subject: string;
  successBody: string;
  fields: FormField[];
};

const name: FormField = {
  name: "name",
  label: "Name",
  type: "text",
  required: true,
  autoComplete: "name",
  placeholder: "Your full name",
  error: "Enter your name.",
};

const email: FormField = {
  name: "email",
  label: "Email",
  type: "email",
  required: true,
  autoComplete: "email",
  placeholder: "you@example.com",
  error: "Enter an email address, like you@example.com.",
};

const phone: FormField = {
  name: "phone",
  label: "Phone",
  type: "tel",
  required: true,
  autoComplete: "tel",
  placeholder: "+91 98765 43210",
  error: "Enter a phone number we can reach you on.",
};

const message: FormField = {
  name: "message",
  label: "Message",
  type: "message",
  required: false,
};

export const contactCopy = {
  pageTitle: "Connect with Out of the Box",
  chooserLabel: "I'm a",
  sentence: {
    lead: "Hello, I'm a",
    switchLabel: (current: string, next: string) =>
      `I'm a ${current}. Switch to ${next}.`,
  },
  photoLabel: (word: string) => `I'm a ${word}`,
  writeLabel: "Or write to us",
  sendingLabel: "Sending…",
  sendAnotherLabel: "Send another",
  successEyebrow: "Sent",
  successTitle: (firstName: string) =>
    firstName ? `Thank you, ${firstName}.` : "Thank you.",
  errors: {
    failed: (email: string) =>
      `Your details didn't send. Check your connection and try again, or email us at ${email}.`,
    notConnected: (email: string) =>
      `This form isn't connected yet. Email us at ${email} instead.`,
    summary: "Check the highlighted fields.",
  },
  forms: {
    brand: {
      tab: "Brand",
      word: "brand",
      image: "/images/photos/about-office.jpg",
      title: "Become a partner.",
      intro:
        "Tell us about your brand and what you're planning. We'll reply by email or phone.",
      submitLabel: "Send enquiry",
      subject: "New brand enquiry",
      successBody: "Your enquiry is with us. We'll be in touch soon.",
      fields: [
        name,
        {
          name: "instagram",
          label: "Brand Instagram",
          type: "handle",
          required: true,
          placeholder: "yourbrand",
          error: "Enter your brand's Instagram handle.",
        },
        email,
        phone,
        {
          name: "website",
          label: "Website",
          type: "website",
          required: false,
          autoComplete: "url",
          placeholder: "yourbrand.com",
          error: "Enter a web address, like yourbrand.com.",
        },
        { ...message, placeholder: "What are you launching, and when?" },
      ],
    },
    creator: {
      tab: "Creator",
      word: "creator",
      image: "/images/creators/mannat-pathania.jpg",
      title: "Join the community.",
      intro:
        "We work with a curated network of creators, tastemakers, and storytellers. Share your details and we'll be in touch.",
      submitLabel: "Send application",
      subject: "New creator application",
      successBody: "Your details are with us. We'll be in touch soon.",
      fields: [
        name,
        {
          name: "instagram",
          label: "Instagram",
          type: "handle",
          required: true,
          autoComplete: "username",
          placeholder: "yourhandle",
          error: "Enter your Instagram handle.",
        },
        email,
        phone,
        { ...message, placeholder: "Tell us about your work and the brands you love." },
      ],
    },
  } satisfies Record<Audience, AudienceForm>,
};
