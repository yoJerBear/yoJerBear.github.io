// Add, remove, or reorder projects here. The Work page updates itself.
// year, status, and tags are optional.
export const projects = [
  {
    title: 'LiveKit Agent Generator',
    status: 'Working',
    description:
      'Fill in a web form about a business and get runnable LiveKit voice agents back in under a minute: a web/mobile assistant, an inbound phone receptionist, and an outbound caller scaffold.',
    href: 'https://github.com/yoJerBear/livekit-agent-generator',
    tags: ['Python', 'LiveKit', 'Deepgram', 'OpenAI', 'Cartesia'],
  },
  {
    title: 'Daily Task Voice Agent',
    status: 'In progress',
    description:
      'A standup assistant you talk to. It walks through a five-phase standup, reads your meetings from a YAML schedule, finds open focus blocks, and saves a markdown summary.',
    href: 'https://github.com/yoJerBear/Daily-Task-Voice-Agent',
    tags: ['Python', 'LiveKit', 'Voice', 'YAML'],
  },
  {
    title: 'Mini Quant Terminal',
    status: 'Research prototype',
    description:
      'A Streamlit dashboard that labels market regimes (trend up, trend down, sideways, high volatility), switches strategy by regime, and backtests with costs against buy-and-hold, including an out-of-sample split.',
    href: 'https://github.com/yoJerBear/mini-quant-terminal',
    tags: ['Python', 'Streamlit', 'yfinance', 'pytest'],
  },
]
