export interface IntegrationOption {
  id: string;
  label: string;
  description: string;
  freeTier: boolean;
  docsUrl: string;
  envVars: string[];
  setupNote: string;
  npmPackages?: string[];
}

export interface IntegrationCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  options: IntegrationOption[];
}

export const integrationCategories: IntegrationCategory[] = [
  {
    id: "payments",
    title: "Payments",
    description: "Accept money from customers and manage subscriptions.",
    icon: "CreditCard",
    color: "text-blue-500",
    options: [
      {
        id: "stripe",
        label: "Stripe",
        description: "Industry standard for payments.",
        freeTier: true,
        docsUrl: "https://stripe.com/docs",
        envVars: ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"],
        setupNote: "Install @stripe/stripe-js and stripe. Use Elements for checkout.",
        npmPackages: ["stripe", "@stripe/stripe-js"]
      },
      {
        id: "razorpay",
        label: "Razorpay",
        description: "Leading payment gateway in India.",
        freeTier: true,
        docsUrl: "https://razorpay.com/docs/",
        envVars: ["RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET"],
        setupNote: "Integrate Razorpay SDK for seamless checkout.",
        npmPackages: ["razorpay"]
      },
      {
        id: "paypal",
        label: "PayPal",
        description: "Global payment platform.",
        freeTier: true,
        docsUrl: "https://developer.paypal.com/docs/",
        envVars: ["PAYPAL_CLIENT_ID", "PAYPAL_CLIENT_SECRET"],
        setupNote: "Use PayPal REST APIs or JavaScript SDK.",
      },
      {
        id: "lemon_squeezy",
        label: "Lemon Squeezy",
        description: "Payments, tax, and subscriptions for software companies.",
        freeTier: true,
        docsUrl: "https://docs.lemonsqueezy.com/",
        envVars: ["LEMON_SQUEEZY_API_KEY", "LEMON_SQUEEZY_WEBHOOK_SECRET"],
        setupNote: "Use Lemon Squeezy API for merchant of record services.",
      }
    ]
  },
  {
    id: "email",
    title: "Email",
    description: "Send transactional and marketing emails.",
    icon: "Mail",
    color: "text-red-500",
    options: [
      {
        id: "resend",
        label: "Resend",
        description: "Email for developers.",
        freeTier: true,
        docsUrl: "https://resend.com/docs",
        envVars: ["RESEND_API_KEY"],
        setupNote: "Install resend. Great for React Email integration.",
        npmPackages: ["resend"]
      },
      {
        id: "sendgrid",
        label: "SendGrid",
        description: "Reliable email delivery at scale.",
        freeTier: true,
        docsUrl: "https://docs.sendgrid.com/",
        envVars: ["SENDGRID_API_KEY"],
        setupNote: "Install @sendgrid/mail for robust email sending.",
      },
      {
        id: "aws_ses",
        label: "AWS SES",
        description: "Cost-effective email service.",
        freeTier: false,
        docsUrl: "https://docs.aws.amazon.com/ses/",
        envVars: ["AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY", "AWS_REGION"],
        setupNote: "Use AWS SDK for JavaScript (v3) to send emails via SES.",
      }
    ]
  },
  {
    id: "analytics",
    title: "Analytics",
    description: "Track user behavior and product usage.",
    icon: "BarChart",
    color: "text-purple-500",
    options: [
      {
        id: "posthog",
        label: "PostHog",
        description: "Open-source product analytics.",
        freeTier: true,
        docsUrl: "https://posthog.com/docs",
        envVars: ["NEXT_PUBLIC_POSTHOG_KEY", "NEXT_PUBLIC_POSTHOG_HOST"],
        setupNote: "Install posthog-js. Initialize in a custom provider.",
      },
      {
        id: "mixpanel",
        label: "Mixpanel",
        description: "Advanced product analytics.",
        freeTier: true,
        docsUrl: "https://developer.mixpanel.com/docs",
        envVars: ["NEXT_PUBLIC_MIXPANEL_TOKEN"],
        setupNote: "Install mixpanel-browser for client-side tracking.",
      },
      {
        id: "google_analytics",
        label: "Google Analytics 4",
        description: "Standard web analytics.",
        freeTier: true,
        docsUrl: "https://developers.google.com/analytics",
        envVars: ["NEXT_PUBLIC_GA_MEASUREMENT_ID"],
        setupNote: "Use @next/third-parties/google for easy GA4 integration.",
      }
    ]
  },
  {
    id: "monitoring",
    title: "Error Monitoring",
    description: "Catch and track application errors.",
    icon: "Activity",
    color: "text-orange-500",
    options: [
      {
        id: "sentry",
        label: "Sentry",
        description: "Comprehensive error tracking.",
        freeTier: true,
        docsUrl: "https://docs.sentry.io/",
        envVars: ["NEXT_PUBLIC_SENTRY_DSN", "SENTRY_AUTH_TOKEN"],
        setupNote: "Install @sentry/nextjs and run the initialization wizard.",
      },
      {
        id: "rollbar",
        label: "Rollbar",
        description: "Real-time error monitoring.",
        freeTier: true,
        docsUrl: "https://docs.rollbar.com/",
        envVars: ["ROLLBAR_ACCESS_TOKEN", "NEXT_PUBLIC_ROLLBAR_CLIENT_TOKEN"],
        setupNote: "Install rollbar for server and client error tracking.",
      }
    ]
  },
  {
    id: "search",
    title: "Search",
    description: "Provide fast, relevant search experiences.",
    icon: "Search",
    color: "text-cyan-500",
    options: [
      {
        id: "algolia",
        label: "Algolia",
        description: "Hosted search engine.",
        freeTier: true,
        docsUrl: "https://www.algolia.com/doc/",
        envVars: ["NEXT_PUBLIC_ALGOLIA_APP_ID", "NEXT_PUBLIC_ALGOLIA_SEARCH_KEY", "ALGOLIA_ADMIN_KEY"],
        setupNote: "Install algoliasearch and react-instantsearch-hooks-web.",
      },
      {
        id: "meilisearch",
        label: "Meilisearch",
        description: "Open-source, lightning-fast search.",
        freeTier: true,
        docsUrl: "https://www.meilisearch.com/docs",
        envVars: ["NEXT_PUBLIC_MEILISEARCH_HOST", "MEILISEARCH_MASTER_KEY"],
        setupNote: "Install meilisearch SDK. Can be self-hosted.",
      }
    ]
  }
];

export function getIntegrationCategory(categoryId: string): IntegrationCategory | undefined {
  return integrationCategories.find(c => c.id === categoryId);
}

export function getIntegrationOption(categoryId: string, optionId: string): IntegrationOption | undefined {
  const category = getIntegrationCategory(categoryId);
  return category?.options.find(o => o.id === optionId);
}
