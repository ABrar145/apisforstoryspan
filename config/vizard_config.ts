export const vizardConfig = {
  defaultProject: {
    lang: "en",
    preferLength: [0],
    videoType: 2,
  },
  //prompt experiments: 
  experiments: {
    shortClips: {
      lang: "en",
      preferLength: [1],
      videoType: 2,
    },

    mediumClips: {
      lang: "en",
      preferLength: [2],
      videoType: 2,
    },

    longHighlight: {
      lang: "en",
      preferLength: [4],
      videoType: 2,
    },

    funnyMoments: {
      lang: "en",
      preferLength: [2],
      videoType: 2,
      keyword: "funny moments"
    },

    emotionalMoments: {
      lang: "en",
      preferLength: [2],
      videoType: 2,
      keyword: "emotional moments"
    },

    inspirationalMoments: {
      lang: "en",
      preferLength: [2],
      videoType: 2,
      keyword: "inspiring moments"
    },

    topicFocused: {
      lang: "en",
      preferLength: [2],
      videoType: 2,
      keyword: "important discussion points"
    },

    silenceRemoved: {
      lang: "en",
      preferLength: [2],
      videoType: 2,
      removeSilenceSwitch: true
    },
    
    verticalClips: {
      lang: "en",
      preferLength: [1],
      videoType: 2,
      ratioOfClip: 1
    },

    
    horizontalClips: {
      lang: "en",
      preferLength: [2],
      videoType: 2,
      ratioOfClip: 2
    },
  }
} as const;

export type VizardProfile = keyof typeof vizardConfig.experiments;