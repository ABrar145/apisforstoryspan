export const vizardConfig = {
  defaultProject: {
    lang: "en",
    preferLength: [0],
    videoType: 2,
  },

  experiments: {
    shortClips: {
      lang: "en",
      preferLength: [30],
      videoType: 2,
    },

    mediumClips: {
      lang: "en",
      preferLength: [60],
      videoType: 2,
    },

    longHighlight: {
      lang: "en",
      preferLength: [180],
      videoType: 2,
    },

    youtubeTest: {
      lang: "en",
      preferLength: [60],
      videoType: 3,
    }
  }
} as const;

export type VizardProfile = keyof typeof vizardConfig.experiments;