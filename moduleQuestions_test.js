const moduleQuestions = {
  1: {
    mcq: [
      {
        id: 1,
        topic: "Flutter Overview",
        question: "What is Flutter and what makes it unique compared to other cross-platform frameworks?",
        options: [
          "A UI framework that uses WebView to render apps on multiple platforms",
          "Google's open-source UI framework that compiles to native code using Dart and Skia graphics engine",
          "A JavaScript framework for building mobile websites",
          "A database management system for mobile apps"
        ],
        correct: 1,
        explanation: "Flutter is Google's open-source UI framework that compiles directly to native ARM code using Dart and the Skia graphics engine. Unlike React Native (which uses JavaScript bridges) or Xamarin, Flutter does not use WebView or OEM widgets. It paints its own widgets using Skia, giving pixel-perfect control and consistent 60fps performance across platforms. The framework uses a unique 3-tree architecture (Widget, Element, Render trees) and supports hot reload for instant development feedback."
      }
    ],
    interview: [
      {
        q: "Test question?",
        a: "Test answer."
      }
    ]
  }
};
