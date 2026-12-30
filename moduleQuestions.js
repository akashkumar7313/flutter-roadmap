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
      },
      {
        id: 2,
        topic: "Flutter Installation",
        question: "Which command verifies that Flutter is correctly installed and identifies missing dependencies?",
        options: [
          "flutter install",
          "flutter doctor",
          "flutter verify",
          "flutter check"
        ],
        correct: 1,
        explanation: "<code>flutter doctor</code> is the diagnostic command that checks your development environment. It verifies the Flutter SDK version, detects connected devices, checks IDE plugins (VS Code, Android Studio), validates the Dart SDK, and identifies any missing dependencies like Android licenses, Xcode tools, or platform-specific requirements. Each issue is reported with a suggested fix, making it the first command to run after installation."
      },
      {
        id: 3,
        topic: "IDE Setup",
        question: "Which feature of Flutter allows developers to see code changes reflected instantly without losing the current app state?",
        options: [
          "Live Compilation",
          "Stateful Injection",
          "Hot Reload",
          "Instant Refresh"
        ],
        correct: 2,
        explanation: "<strong>Hot Reload</strong> is Flutter's flagship developer feature. It works by injecting updated Dart source code into the running Dart VM (JIT compilation). The framework rebuilds the widget tree while preserving the app state. This is possible because Flutter's architecture separates the widget tree (configuration) from the element tree (state management) and render tree (painting). Hot Restart, by contrast, destroys and recreates the entire app state. Hot Reload only works in debug mode with JIT compilation."
      },
      {
        id: 4,
        topic: "SDK Installation",
        question: "What is the minimum recommended RAM and disk space for Flutter development according to system requirements?",
        options: [
          "4GB RAM, 2GB disk space",
          "8GB RAM, 4GB disk space",
          "16GB RAM, 8GB disk space",
          "2GB RAM, 1GB disk space"
        ],
        correct: 1,
        explanation: "Flutter officially recommends a minimum of <strong>8GB RAM</strong> and <strong>4GB of available disk space</strong> (not including IDE/tool space). The 64-bit operating system requirement ensures compatibility with Android emulators and iOS simulators. While Flutter itself is lightweight, the Android emulator, Android Studio/VS Code, and the Flutter SDK together consume significant resources. For production builds with Android, disk space requirements increase due to Gradle dependencies and cache files."
      },
      {
        id: 5,
        topic: "Setup & Devices",
        question: "Which command lists all connected devices (physical and virtual) available for running Flutter apps?",
        options: [
          "flutter list",
          "flutter devices",
          "flutter emulators",
          "flutter connect"
        ],
        correct: 1,
        explanation: "<code>flutter devices</code> scans for all connected devices including Android phones (with USB debugging enabled), iOS devices (connected via USB and trusted), Android emulators running in AVD Manager, iOS simulators launched via Xcode, Chrome (for web builds), and desktop targets. The output shows device name, platform, OS version, and ID. This command is essential for verifying connectivity before running <code>flutter run</code>."
      }
    ],
    interview: [
      {
        q: "Explain the Flutter 3-tree architecture and how hot reload leverages it.",
        a: "Flutter uses three interconnected trees: the <strong>Widget Tree</strong> (configuration and description of the UI), the <strong>Element Tree</strong> (manages the lifecycle and state of each widget instance), and the <strong>Render Tree</strong> (handles layout, painting, and hit testing). When hot reload triggers, only the widget tree is rebuilt from the new Dart code. The element tree detects changes in the configuration and updates the render tree incrementally, without losing state. This is why hot reload is instant \u2014 it reuses existing element and render objects rather than recreating them."
      },
      {
        q: "What issues does 'flutter doctor' commonly detect, and how would you fix a failed check?",
        a: "<code>flutter doctor</code> checks for Android SDK installation, Android licenses (often need <code>flutter doctor --android-licenses</code> to accept), Xcode and iOS tools on macOS, connected devices, IDE plugins (Flutter + Dart), and the Chrome browser for web development. Common fixes include running <code>flutter doctor --android-licenses</code> to accept license agreements, installing missing Android SDK components through Android Studio's SDK Manager, updating Xcode command line tools with <code>xcode-select --install</code>, or reinstalling the Flutter extension in VS Code."
      },
      {
        q: "Compare the Flutter SDK download approach for Windows, macOS, and Linux. What are the key differences?",
        a: "On <strong>Windows</strong>, developers download the ZIP, extract it (e.g., C:\\src\\flutter), and add the <code>bin</code> folder to the System PATH environment variable. On <strong>macOS</strong>, the SDK is downloaded as a tarball, extracted to <code>~/development/flutter</code>, and the PATH is updated in the shell profile (<code>.zshrc</code> or <code>.bash_profile</code>). macOS additionally requires Xcode and CocoaPods for iOS builds. On <strong>Linux</strong>, the process is similar to macOS but requires specific system dependencies like <code>clang</code>, <code>cmake</code>, and <code>gtk</code> development headers for Linux desktop support. All platforms require running <code>flutter doctor</code> post-installation to verify the setup."
      }
    ]
  },
  2: {
    mcq: [
      {
        id: 1,
        topic: "Dart Variables",
        question: "What is the difference between 'final' and 'const' in Dart?",
        options: [
          "There is no difference; both are interchangeable",
          "'final' is evaluated at runtime and set once; 'const' is a compile-time constant",
          "'const' is mutable; 'final' is immutable",
          "'final' can only be used with classes; 'const' with primitive types"
        ],
        correct: 1,
        explanation: "In Dart, <strong>final</strong> means the variable can only be assigned once, but the value is determined at runtime (e.g., <code>final now = DateTime.now();</code>). <strong>const</strong> means the value must be known at compile time and is deeply immutable (e.g., <code>const pi = 3.14159;</code>). A const variable also implies final, but not vice versa. Const can be used in class-level with <code>static const</code> and also for creating constant constructors. Additionally, const objects are canonicalized \u2014 identical const objects refer to the same instance in memory."
      },
      {
        id: 2,
        topic: "Null Safety",
        question: "In Dart null safety, what does the '?' operator signify when appended to a type?",
        options: [
          "The variable must be initialized immediately",
          "The variable can hold a null value",
          "The variable is a constant",
          "The variable is a late-initialized variable"
        ],
        correct: 1,
        explanation: "In Dart's sound null safety (introduced in Dart 2.12), appending <code>?</code> to a type makes it <strong>nullable</strong>, meaning the variable can hold either a value of that type or <code>null</code>. For example, <code>String? name</code> can store either a String or null. Without <code>?</code>, the type is non-nullable and cannot be null \u2014 this is enforced at compile time. This eliminates null reference errors (like NullPointerException in Java) at runtime by catching them during compilation."
      },
      {
        id: 3,
        topic: "Dart OOP",
        question: "What keyword does Dart use to reuse methods and properties from another class in a way that avoids single-inheritance limitations?",
        options: [
          "extends",
          "implements",
          "with",
          "abstract"
        ],
        correct: 2,
        explanation: "Dart uses the <strong>with</strong> keyword to apply <strong>mixins</strong>, which are a way to reuse code across multiple class hierarchies without traditional inheritance. While <code>extends</code> gives single inheritance and <code>implements</code> enforces an interface contract, <code>with</code> allows a class to include the properties and methods of a mixin class without being its subclass. A mixin is declared with the <code>mixin</code> keyword (e.g., <code>mixin Flyable { void fly() => ... }</code>) and used as <code>class Bird extends Animal with Flyable</code>."
      },
      {
        id: 4,
        topic: "Collections",
        question: "Which Dart collection type stores key-value pairs where keys must be unique?",
        options: [
          "List",
          "Set",
          "Map",
          "Queue"
        ],
        correct: 2,
        explanation: "A <strong>Map</strong> in Dart is an unordered collection of key-value pairs where each key must be unique. Keys and values can be of any type (e.g., <code>Map&lt;String, int&gt; ages = {'Alice': 30, 'Bob': 25};</code>). A <strong>List</strong> is an ordered, index-based collection. A <strong>Set</strong> stores unique values without keys. A <strong>Queue</strong> is a first-in-first-out collection. Maps support operations like <code>putIfAbsent</code>, <code>containsKey</code>, and <code>entries</code> for iteration."
      },
      {
        id: 5,
        topic: "Functions",
        question: "What is the output of: 'void main() { print(makeGreeting()); } String makeGreeting({String name = 'Guest'}) => 'Hello, $name!';'?",
        options: [
          "Hello, null!",
          "Hello, !",
          "Hello, Guest!",
          "Compilation error"
        ],
        correct: 2,
        explanation: "The function <code>makeGreeting</code> has a named parameter <code>name</code> with a default value of <code>'Guest'</code>. Named parameters in Dart are enclosed in curly braces <code>{}</code> and are optional by default. When no argument is passed, Dart uses the default value specified in the function signature. Since <code>name</code> defaults to <code>'Guest'</code>, the output is <code>Hello, Guest!</code>."
      }
    ],
    interview: [
      {
        q: "Explain Dart's sound null safety. How does it differ from Java or Kotlin null handling?",
        a: "Dart's sound null safety guarantees that a non-nullable type can never be null at runtime \u2014 the compiler proves this statically. Unlike Java where @Nullable/@NonNull annotations are optional hints, Dart makes null safety part of the type system. Kotlin also has null safety, but Dart's is considered 'sound' because the compiler eliminates null checks at runtime where they are proven unnecessary, optimizing the compiled code. Dart introduces <code>?</code> for nullable types, <code>!</code> for null assertion, <code>??</code> for default values, <code>?.</code> for conditional access, and <code>late</code> for deferred initialization. This results in zero null reference exceptions in production code when following the rules."
      },
      {
        q: "What are mixins in Dart and how do they differ from interfaces and abstract classes?",
        a: "Mixins in Dart provide a way to reuse code across multiple class hierarchies. A mixin is declared with the <code>mixin</code> keyword and can have properties and methods. Unlike <strong>abstract classes</strong>, mixins cannot be extended and are not meant to be instantiated. Unlike <strong>interfaces</strong> (which use the <code>implements</code> keyword and only define contracts), mixins provide actual implementation that gets copied into the class. A major difference is that mixins solve the diamond problem by linearization \u2014 Dart flattens the inheritance chain. Practical use cases include sharing functionality like <code>TickerProviderStateMixin</code> for animations across unrelated widget classes."
      },
      {
        q: "Compare Dart's 'var', 'dynamic', and 'Object' types. When would you use each?",
        a: "<code>var</code> tells the compiler to infer the type from the assigned value. Once assigned, the type is fixed \u2014 you cannot reassign a different type. <code>dynamic</code> disables type checking entirely; you can reassign any type and access any member, but risk runtime errors. <code>Object</code> is the root of the type hierarchy but still provides compile-time type checking \u2014 you cannot call members that are not on Object without casting. Best practice is to use <code>var</code> with explicit types on public APIs, avoid <code>dynamic</code> in production code, and use <code>Object</code> only when implementing truly heterogeneous containers with type checks."
      }
    ]
  },
  3: {
    mcq: [
      {
        id: 1,
        topic: "Widget Tree Architecture",
        question: "What is the correct order of trees in Flutter's rendering architecture?",
        options: [
          "Render Tree -> Element Tree -> Widget Tree",
          "Widget Tree -> Render Tree -> Element Tree",
          "Widget Tree -> Element Tree -> Render Tree",
          "Element Tree -> Widget Tree -> Render Tree"
        ],
        correct: 2,
        explanation: "Flutter's architecture consists of three trees in this order: <strong>Widget Tree</strong> (the configuration you write in code, lightweight and immutable), <strong>Element Tree</strong> (creates and manages the lifecycle of each widget instance, holds state), and <strong>Render Tree</strong> (handles layout, painting, and hit testing). The Widget creates an Element via <code>createElement()</code>, and the Element creates a RenderObject via <code>createRenderObject()</code> for render widgets. This separation allows Flutter to rebuild widget trees cheaply while reusing elements and render objects."
      },
      {
        id: 2,
        topic: "BuildContext",
        question: "What is the primary purpose of BuildContext in Flutter?",
        options: [
          "To manage HTTP requests",
          "To provide the location of a widget in the widget tree and access inherited widgets",
          "To handle user input events",
          "To compile Dart code to native machine code"
        ],
        correct: 1,
        explanation: "<strong>BuildContext</strong> is a handle to the location of a widget in the widget tree. Its primary purpose is to provide access to the widget's position in the tree, which enables operations like <code>Theme.of(context)</code>, <code>Navigator.of(context)</code>, <code>MediaQuery.of(context)</code>, and <code>Scaffold.of(context)</code>. Each widget has its own BuildContext, which is the Element object that implements the BuildContext interface. The context is passed to the <code>build</code> method and can be used to locate parent widgets via inheritance, making it fundamental to Flutter's composition model."
      },
      {
        id: 3,
        topic: "Stateless vs Stateful",
        question: "Which statement correctly distinguishes StatelessWidget from StatefulWidget?",
        options: [
          "StatelessWidget can have mutable state; StatefulWidget cannot",
          "StatelessWidget cannot change after being built; StatefulWidget can change over time using setState()",
          "StatelessWidget is only for iOS; StatefulWidget is for Android",
          "StatelessWidget uses less memory than StatefulWidget by a factor of 10x"
        ],
        correct: 1,
        explanation: "A <strong>StatelessWidget</strong> is immutable \u2014 once built, its properties cannot change. It describes UI that depends only on the configuration provided and the current BuildContext. A <strong>StatefulWidget</strong> generates a <code>State</code> object that can hold mutable state and trigger UI rebuilds via <code>setState()</code>. The widget itself is still immutable (like all widgets in Flutter), but the associated State object persists across rebuilds. Use StatelessWidget when the UI doesn't need to change dynamically; use StatefulWidget when you need to react to user input, timers, or network responses."
      },
      {
        id: 4,
        topic: "Element Tree",
        question: "What happens during a hot reload in terms of the three trees?",
        options: [
          "All three trees are completely rebuilt from scratch",
          "The Widget Tree is rebuilt, existing Elements are updated in place, and Render Tree is reused as much as possible",
          "Only the Render Tree is recreated",
          "Only the Element Tree is rebuilt; Widget and Render trees remain unchanged"
        ],
        correct: 1,
        explanation: "During a <strong>hot reload</strong>, the Dart VM compiles the changed source code and sends the update to the running app. Flutter rebuilds only the <strong>Widget Tree</strong> with the new configuration. Each widget's <code>canUpdate</code> method checks if the new widget can update the existing Element (same runtimeType and same Key). If so, the Element's configuration is updated in place. The <strong>Render Tree</strong> is reused as much as possible, with only properties that changed being updated. This is why hot reload is fast and preserves state \u2014 elements and render objects are recycled."
      },
      {
        id: 5,
        topic: "Architecture Overview",
        question: "Which layer of Flutter's architecture is responsible for converting the widget hierarchy into actual pixels on the screen?",
        options: [
          "The Dart Framework Layer",
          "The Engine Layer (Skia/Impeller)",
          "The Platform Channels Layer",
          "The Material Library Layer"
        ],
        correct: 1,
        explanation: "The <strong>Engine Layer</strong>, written in C/C++, contains Skia (or Impeller on newer Flutter versions) which is the graphics library responsible for rasterizing the widget tree onto the screen. The <strong>Dart Framework Layer</strong> (the <code>flutter</code> package) handles widgets, rendering, gesture detection, and animation, but ultimately sends rendering commands to the engine. The engine also handles text layout, I/O, plugin communication via platform channels, and Dart VM management. This separation allows the framework to be updated independently from the engine."
      }
    ],
    interview: [
      {
        q: "Explain Flutter's 3-tree architecture in detail. Why does Flutter use three separate trees?",
        a: "Flutter separates UI into three trees for performance optimization. The <strong>Widget Tree</strong> is a lightweight configuration tree that is cheap to rebuild \u2014 widgets are immutable descriptions of UI. The <strong>Element Tree</strong> bridges widgets and render objects, managing lifecycle and state. The <strong>Render Tree</strong> handles the expensive layout and painting computations. This separation is crucial because it allows Flutter to rebuild the widget tree on every frame (which is fast since widgets are just configuration objects) while reusing the same element and render objects. Without this separation, every frame would require relayout and repainting from scratch."
      },
      {
        q: "What is BuildContext and why is it important? Can you give examples of how it is used?",
        a: "BuildContext is the interface implemented by Element objects, representing a widget's position in the widget tree. It is essential for accessing inherited widgets like Theme, Navigator, MediaQuery, and Scaffold. For example, <code>Theme.of(context)</code> traverses upward through the element tree to find the nearest Theme, <code>Navigator.of(context)</code> finds the nearest navigator for routing, and <code>MediaQuery.of(context)</code> accesses screen dimensions. Each widget has its own BuildContext. A common mistake is using a context that is out of scope \u2014 for example, using a BuildContext from a widget that has been disposed \u2014 which can lead to runtime errors. The context also provides access to the widget's render object and size after the layout phase."
      },
      {
        q: "Compare StatelessWidget and StatefulWidget. When should you use each, and how do they interact with the widget lifecycle?",
        a: "StatelessWidget should be used when the UI can be fully described by its constructor arguments and never needs to change dynamically. It has a single lifecycle method: <code>build()</code>. StatefulWidget is needed when the UI must change in response to events. Its lifecycle includes <code>createState()</code>, <code>initState()</code>, <code>didChangeDependencies()</code>, <code>build()</code>, <code>didUpdateWidget()</code>, <code>setState()</code>, and <code>dispose()</code>. The key insight: the widget itself is immutable, but the <code>State</code> object is persistent and mutable. Use StatefulWidget for forms, animations, streaming data, timers, or any UI that updates asynchronously. Prefer StatelessWidget for purely presentational components."
      }
    ]
  },
  4: {
    mcq: [
      {
        id: 1,
        topic: "Layout Widgets",
        question: "Which widget is used to overlay multiple children on top of each other in Flutter?",
        options: [
          "Row",
          "Column",
          "Stack",
          "ListView"
        ],
        correct: 2,
        explanation: "<strong>Stack</strong> allows children to be positioned on top of each other (z-axis layering), similar to CSS <code>position: absolute</code>. Children are painted in order, so the last child appears on top. You can position children using <code>Positioned</code> widget for exact placement or <code>Alignment</code> via the <code>align</code> property."
      },
      {
        id: 2,
        topic: "Text & Image",
        question: "Which property of the Image widget specifies how an image should be inscribed into the available space?",
        options: [
          "fit",
          "alignment",
          "filterQuality",
          "repeat"
        ],
        correct: 0,
        explanation: "The <strong>fit</strong> property of the <code>Image</code> widget controls how the image is inscribed into the available space. Values include <code>BoxFit.contain</code> (show entire image preserving aspect ratio), <code>BoxFit.cover</code> (fill the box, cropping as needed), <code>BoxFit.fill</code> (stretch to fill, ignoring aspect ratio)."
      },
      {
        id: 3,
        topic: "Forms",
        question: "Which widget is the recommended way to handle form validation in Flutter?",
        options: [
          "TextEditingController",
          "Form widget with GlobalKey<FormState>",
          "RawKeyboardListener",
          "GestureDetector"
        ],
        correct: 1,
        explanation: "The <strong>Form</strong> widget combined with a <code>GlobalKey<FormState></code> is the idiomatic way to handle form validation. Each <code>TextFormField</code> within a Form can specify a <code>validator</code> function that returns an error string if validation fails."
      },
      {
        id: 4,
        topic: "Layout Widgets",
        question: "What is the difference between Expanded and Flexible widgets in Flutter?",
        options: [
          "Expanded is only for Columns; Flexible is for Rows",
          "Flexible allows constraints to be tighter; Expanded forces the child to fill available space",
          "There is no difference; they are interchangeable",
          "Expanded uses flex-basis; Flexible uses flex-grow"
        ],
        correct: 1,
        explanation: "Both <strong>Expanded</strong> and <strong>Flexible</strong> control how a child of a Row, Column, or Flex fills available space. <code>Expanded</code> forces its child to fill the available space (tight fit). <code>Flexible</code> allows its child to be smaller than the available space (loose fit)."
      },
      {
        id: 5,
        topic: "ListView",
        question: "What is the performance benefit of using ListView.builder over ListView(children: [...])?",
        options: [
          "There is no performance difference",
          "ListView.builder creates items only when they scroll into view (lazy loading)",
          "ListView.builder is slower but uses less code",
          "ListView.builder caches all items in memory"
        ],
        correct: 1,
        explanation: "<strong>ListView.builder</strong> uses <strong>lazy loading</strong> — it creates child widgets only when they scroll into the viewport and destroys them when they scroll out. This is critical for performance with large or infinite lists."
      }
    ],
    interview: [
      {
        q: "Explain the BoxConstraints model in Flutter. How do constraints flow through the widget tree?",
        a: "Flutter uses a <strong>constraints go down, sizes go up</strong> layout model. A parent widget passes <code>BoxConstraints</code> down to its child. The child must choose a size within those constraints and reports that size back up. The parent then positions the child."
      },
      {
        q: "Compare Row, Column, and Stack. When would you use each in a complex UI?",
        a: "<strong>Row</strong> arranges children horizontally. <strong>Column</strong> arranges children vertically. <strong>Stack</strong> layers children on the z-axis for overlapping elements. In complex UIs, these widgets are nested together."
      },
      {
        q: "How does Flutter handle text rendering and what is the role of TextStyle?",
        a: "Flutter uses the Skia text layout library (Harfbuzz for shaping, ICU for Unicode) through the engine layer. <code>TextStyle</code> controls font family, size, weight, color, and decorations."
      }
    ]
  },
  5: {
    mcq: [
      {
        id: 1,
        topic: "StatefulWidget Lifecycle",
        question: "Which StatefulWidget lifecycle method is called exactly once and is the first to execute after the State object is created?",
        options: [
          "build",
          "initState",
          "didChangeDependencies",
          "didUpdateWidget"
        ],
        correct: 1,
        explanation: "<strong>initState()</strong> is called once when the State object is created. It is the first lifecycle method called and is the correct place to initialize data, subscribe to streams, or set up controllers."
      },
      {
        id: 2,
        topic: "setState",
        question: "What happens when you call setState() in a StatefulWidget?",
        options: [
          "The entire app is rebuilt from scratch",
          "The framework marks the widget as dirty and schedules a rebuild of the subtree",
          "The widget is immediately removed and recreated",
          "Nothing happens until the user interacts with the screen"
        ],
        correct: 1,
        explanation: "When <code>setState()</code> is called, the framework marks the State object as <strong>dirty</strong> and schedules a rebuild on the next frame. Only the subtree rooted at that Element is rebuilt."
      },
      {
        id: 3,
        topic: "Lifecycle Methods",
        question: "In which lifecycle method should you dispose of controllers (AnimationController, TextEditingController) to prevent memory leaks?",
        options: [
          "initState",
          "deactivate",
          "dispose",
          "build"
        ],
        correct: 2,
        explanation: "The <strong>dispose()</strong> method is called when the State object is permanently removed from the widget tree. This is where you release resources like controllers and stream subscriptions."
      },
      {
        id: 4,
        topic: "StatefulWidget Lifecycle",
        question: "When is didChangeDependencies() called in a StatefulWidget?",
        options: [
          "Only once, immediately after the widget is created",
          "Whenever the parent widget rebuilds with new configuration",
          "When a dependency of the state changes, such as an InheritedWidget the widget depends on",
          "When the widget is removed from the tree"
        ],
        correct: 2,
        explanation: "<strong>didChangeDependencies()</strong> is called whenever a dependency of the State object changes, most commonly when an <strong>InheritedWidget</strong> (like Theme, MediaQuery) updates."
      },
      {
        id: 5,
        topic: "State Management",
        question: "What does calling setState() after dispose() cause in Flutter?",
        options: [
          "Causes a lint warning but works correctly",
          "Throws a runtime error because the State is no longer mounted",
          "Silently ignores the call",
          "Crashes the app immediately"
        ],
        correct: 1,
        explanation: "Calling <code>setState()</code> after <code>dispose()</code> throws a runtime error. Check the <code>mounted</code> property before calling setState in async callbacks."
      }
    ],
    interview: [
      {
        q: "Walk me through the complete lifecycle of a StatefulWidget from creation to disposal.",
        a: "A StatefulWidget begins with <code>createState()</code>, then <code>initState()</code> for one-time initialization. <code>didChangeDependencies()</code> runs after initState and when InheritedWidget dependencies change. <code>build()</code> constructs the UI. <code>didUpdateWidget()</code> is called when the parent rebuilds. <code>setState()</code> triggers a rebuild. <code>deactivate()</code> and <code>dispose()</code> handle removal and cleanup."
      },
      {
        q: "How does setState() work internally? What happens to the rest of the widget tree?",
        a: "setState() marks the State's Element as dirty, adding it to BuildOwner's dirty list. On the next frame, only the dirty subtree is rebuilt. Flutter's diffing algorithm determines which child Elements can be updated vs replaced, making targeted rebuilds efficient."
      },
      {
        q: "What is the mounted property in State, and why is it important for async operations?",
        a: "<code>mounted</code> indicates whether the State object is still in the widget tree. It is critically important for async callbacks because a Future may complete after the widget has been disposed. Always guard setState with <code>if (mounted)</code>."
      }
    ]
  },
  6: {
    mcq: [
      {
        id: 1,
        topic: "Navigation Basics",
        question: "Which method is used to push a new route onto the navigation stack?",
        options: [
          "Navigator.push()",
          "Navigator.pushReplacement()",
          "Navigator.pushNamed()",
          "Navigator.pushAndRemoveUntil()"
        ],
        correct: 0,
        explanation: "<strong>Navigator.push()</strong> adds a new route to the top of the navigation stack. The user can press back to pop the route, returning to the previous screen."
      },
      {
        id: 2,
        topic: "Named Routes",
        question: "How do you pass arguments to a named route in Flutter?",
        options: [
          "Via the arguments parameter of Navigator.pushNamed",
          "Named routes cannot accept arguments",
          "Using global variables",
          "By encoding arguments into the route name string"
        ],
        correct: 0,
        explanation: "Arguments are passed via <code>Navigator.pushNamed(context, '/detail', arguments: myObject)</code> and retrieved using <code>ModalRoute.of(context)!.settings.arguments</code>."
      },
      {
        id: 3,
        topic: "Data Passing",
        question: "How do you return data from a pushed route back to the previous route?",
        options: [
          "Using a global singleton",
          "By passing data as the result parameter in Navigator.pop(context, result)",
          "Data cannot be returned",
          "By writing data to a file before popping"
        ],
        correct: 1,
        explanation: "<code>Navigator.pop(context, result)</code> passes data back. The pushing route awaits the push call which returns a Future that completes with the result."
      },
      {
        id: 4,
        topic: "GoRouter",
        question: "What advantage does GoRouter provide over basic Navigator.push/pop?",
        options: [
          "GoRouter is faster than Navigator",
          "GoRouter supports declarative routing with deep linking, redirects, and nested navigation",
          "GoRouter replaces the need for any state management",
          "GoRouter only works with web applications"
        ],
        correct: 1,
        explanation: "<strong>GoRouter</strong> provides declarative routing with built-in support for deep linking, redirects (auth guards), nested navigation, and error pages."
      },
      {
        id: 5,
        topic: "Navigation",
        question: "Which Navigator method clears the entire stack and sets a new route as root?",
        options: [
          "Navigator.popUntil()",
          "Navigator.pushAndRemoveUntil()",
          "Navigator.pushNamed()",
          "Navigator.replace()"
        ],
        correct: 1,
        explanation: "<strong>Navigator.pushAndRemoveUntil()</strong> with predicate <code>(route) => false</code> clears the entire stack. Useful after login to prevent back navigation."
      }
    ],
    interview: [
      {
        q: "Compare imperative navigation (Navigator.push/pop) with declarative navigation (GoRouter). When would you choose each?",
        a: "Imperative navigation is straightforward for simple linear flows. GoRouter is superior for complex apps with authentication, deep linking, web URL support, or nested navigation. GoRouter centralizes route definitions and supports redirects for auth guards."
      },
      {
        q: "How do you pass complex objects between screens in Flutter and handle returning results?",
        a: "Pass objects as constructor arguments for direct push, or use the arguments parameter for named routes. Return data via Navigator.pop(context, result) and await the push Future. For complex shared state, use Provider or Bloc instead."
      },
      {
        q: "What is the Navigator's stack model? How does it handle Android's back button?",
        a: "Navigator maintains a stack of Route objects. Pushing adds, popping removes. On Android, <code>Navigator.maybePop()</code> pops the current route or exits the app. Intercept back with <code>PopScope</code> to show confirmation dialogs."
      }
    ]
  },
  7: {
    mcq: [
      {
        id: 1,
        topic: "Git Basics",
        question: "Which command stages all changed files for the next commit in Git?",
        options: [
          "git commit -a",
          "git add .",
          "git push",
          "git stage"
        ],
        correct: 1,
        explanation: "<code>git add .</code> stages all changes in the current directory to the staging area (index). The staging area allows you to curate exactly what goes into each commit."
      },
      {
        id: 2,
        topic: "Branching",
        question: "What command creates a new branch and immediately switches to it?",
        options: [
          "git branch feature-x",
          "git checkout -b feature-x",
          "git switch feature-x",
          "git branch -d feature-x"
        ],
        correct: 1,
        explanation: "<code>git checkout -b feature-x</code> creates and switches to a new branch. The newer equivalent is <code>git switch -c feature-x</code>."
      },
      {
        id: 3,
        topic: "Pull Requests",
        question: "What is a Pull Request primarily used for in GitHub workflows?",
        options: [
          "To directly merge code into production without review",
          "To propose changes from a feature branch and request code review before merging",
          "To pull changes from remote to local",
          "To delete a branch"
        ],
        correct: 1,
        explanation: "A PR proposes changes from a feature branch, requesting code review and CI checks before merging into the target branch. It facilitates collaboration and quality control."
      },
      {
        id: 4,
        topic: "Merging",
        question: "What happens during a merge conflict in Git?",
        options: [
          "Git automatically chooses the most recent change",
          "Git cannot reconcile differences because the same parts of the same file were modified in both branches",
          "The entire repository becomes corrupted",
          "Git deletes both conflicting versions"
        ],
        correct: 1,
        explanation: "A merge conflict occurs when the same lines of the same file are modified differently. Git marks conflict regions with markers; the developer must manually resolve them."
      },
      {
        id: 5,
        topic: "Git Commands",
        question: "What does 'git log --oneline --graph' display?",
        options: [
          "List of files changed in the last commit",
          "A condensed visual representation of commit history including branch topology",
          "The contents of the latest commit",
          "The diff between working directory and last commit"
        ],
        correct: 1,
        explanation: "<code>git log --oneline --graph</code> shows a compact visual commit history with branch topology, showing where branches diverged and merged."
      }
    ],
    interview: [
      {
        q: "Explain the Git staging area (index) and why it is useful compared to committing directly.",
        a: "The staging area is an intermediate step between the working directory and the repository. It allows you to stage specific files or hunks, crafting focused commits that tell a coherent story. Use <code>git add -p</code> for selective staging."
      },
      {
        q: "What is the GitHub Flow branching strategy? How does it differ from Git Flow?",
        a: "GitHub Flow uses a single main branch with feature branches merged via PRs, emphasizing continuous deployment. Git Flow uses multiple long-lived branches (develop, main, release, hotfix) for scheduled releases with strict versioning."
      },
      {
        q: "How do you resolve a merge conflict in Git step by step?",
        a: "Run <code>git status</code> to see conflicted files. Open each file, find conflict markers, edit to keep the correct version, remove markers, stage with <code>git add</code>, and complete with <code>git merge --continue</code>."
      }
    ]
  },
  8: {
    mcq: [
      {
        id: 1,
        topic: "Implicit Animations",
        question: "Which widget would you use for a simple opacity animation that automatically transitions between values?",
        options: [
          "AnimationController",
          "AnimatedOpacity",
          "TweenAnimationBuilder",
          "Transform"
        ],
        correct: 1,
        explanation: "<strong>AnimatedOpacity</strong> is an implicit animation widget that smoothly transitions opacity when the property changes. It works automatically without manual controller management."
      },
      {
        id: 2,
        topic: "Explicit Animations",
        question: "What is the role of an AnimationController in explicit animations?",
        options: [
          "It tracks the device's refresh rate",
          "It provides animation duration and produces values from 0.0 to 1.0 to drive Tweens",
          "It renders the animated widget on screen",
          "It handles user gesture detection"
        ],
        correct: 1,
        explanation: "An <strong>AnimationController</strong> produces values linearly from 0.0 to 1.0 over a duration. These values are passed to Tween objects to interpolate any property."
      },
      {
        id: 3,
        topic: "Hero Animation",
        question: "What is a Hero animation used for in Flutter?",
        options: [
          "To create 3D rotating effects",
          "To animate a widget flying between routes (shared element transition)",
          "To animate text character by character",
          "To create particle effects"
        ],
        correct: 1,
        explanation: "The <strong>Hero</strong> widget creates a shared element transition between routes. Both routes must have a Hero with the same tag for the animation to work."
      },
      {
        id: 4,
        topic: "Animation Types",
        question: "What is the difference between a CurvedAnimation and a linear animation?",
        options: [
          "CurvedAnimation is slower",
          "CurvedAnimation applies a non-linear easing curve for more natural motion",
          "CurvedAnimation only works with reverse animations",
          "There is no difference"
        ],
        correct: 1,
        explanation: "A <strong>CurvedAnimation</strong> applies an easing curve to the animation progress, making motion feel more natural with acceleration/deceleration effects."
      },
      {
        id: 5,
        topic: "Animations",
        question: "Which method on AnimationController runs the animation continuously?",
        options: [
          "forward()",
          "reverse()",
          "repeat()",
          "animateTo()"
        ],
        correct: 2,
        explanation: "<code>AnimationController.repeat()</code> runs the animation indefinitely until <code>stop()</code> is called. It can be configured with <code>reverse: true</code> for ping-pong."
      }
    ],
    interview: [
      {
        q: "Differentiate between implicit and explicit animations in Flutter. When would you use each?",
        a: "Implicit animations (AnimatedContainer, AnimatedOpacity) automatically animate single property changes without controllers. Use them for simple hover effects or visibility toggles. Explicit animations use AnimationController and Tween for full control over multi-property, sequential, or repeated animations like character movement."
      },
      {
        q: "Explain the Hero animation system. How does Flutter coordinate the transition between two routes?",
        a: "The Hero widget enables shared-element transitions. When navigating, Flutter matches Hero pairs by tag, takes a snapshot of the source position, and animates it to the destination position. Both routes render with the Hero temporarily removed so it appears to fly above the scene."
      },
      {
        q: "How does an AnimationController work with Ticker and Tween? Walk through the lifecycle.",
        a: "Mix in SingleTickerProviderStateMixin, create AnimationController with duration and vsync. Connect to a Tween with tween.animate(controller). Call controller.dispose() in dispose(). The addListener callback triggers setState() on each frame for repainting."
      }
    ]
  },
  9: {
    mcq: [
      {
        id: 1,
        topic: "Shared Preferences",
        question: "What type of data storage is Shared Preferences best suited for?",
        options: [
          "Large binary files",
          "Small key-value pairs like user preferences and app settings",
          "Complex relational data with foreign keys",
          "Full-text search indexes"
        ],
        correct: 1,
        explanation: "<strong>Shared Preferences</strong> is a key-value storage for small simple data like theme preference, login tokens, and onboarding flags. Not suitable for large or structured data."
      },
      {
        id: 2,
        topic: "SQFlite",
        question: "Which package is the standard SQLite database solution for Flutter on mobile?",
        options: [
          "firebase_database",
          "sqflite",
          "hive",
          "drift"
        ],
        correct: 1,
        explanation: "<strong>sqflite</strong> is the most widely used SQLite plugin, providing SQL-based relational database with CRUD operations, transactions, and raw SQL queries."
      },
      {
        id: 3,
        topic: "Drift ORM",
        question: "What is a key advantage of Drift over raw SQFlite?",
        options: [
          "Drift is faster than raw SQL",
          "Drift provides type-safe queries with auto-generated Dart code at compile time",
          "Drift does not require database setup",
          "Drift stores data in the cloud"
        ],
        correct: 1,
        explanation: "<strong>Drift</strong> generates type-safe DAO code at compile time, catching SQL errors during compilation. It supports reactive queries that auto-notify UI on data changes."
      },
      {
        id: 4,
        topic: "Local Database",
        question: "What is the primary difference between Hive and SharedPreferences?",
        options: [
          "Hive stores data in the cloud",
          "Hive is a NoSQL key-value database that can store complex objects efficiently",
          "There is no difference",
          "SharedPreferences is a database; Hive is state management"
        ],
        correct: 1,
        explanation: "<strong>Hive</strong> is a NoSQL key-value database written in Dart. Unlike SharedPreferences, it can store complex objects via TypeAdapters and works on all platforms including web."
      },
      {
        id: 5,
        topic: "SQFlite",
        question: "How does SQFlite handle database migrations?",
        options: [
          "Automatically without developer input",
          "Via the onUpgrade callback with version numbers for schema changes",
          "SQFlite does not support migrations",
          "Via SQL files in the assets folder"
        ],
        correct: 1,
        explanation: "SQFlite uses the <strong>onUpgrade</strong> callback in openDatabase(). When you increment the database version, this callback runs with old and new versions for ALTER TABLE statements."
      }
    ],
    interview: [
      {
        q: "Compare SharedPreferences, Hive, SQFlite, and Drift. When would you use each?",
        a: "SharedPreferences for simple key-value pairs under 100KB. Hive for caching API responses or serialized objects without SQL. SQFlite for structured relational data with manual SQL. Drift for type-safe ORM with reactive streams and auto-migrations in complex offline-first apps."
      },
      {
        q: "Explain how to handle database migrations in SQFlite and Drift. Why are they important?",
        a: "In SQFlite, use onUpgrade with version numbers and ALTER TABLE statements. In Drift, migrations can be automatic from schema changes. Migrations are critical for updating app data without losing user data."
      },
      {
        q: "How does Flutter handle file system access for persistent data?",
        a: "Use path_provider package. getApplicationDocumentsDirectory() for persistent files. getTemporaryDirectory() for cache. getExternalStorageDirectory() (Android) for shared storage. Essential for storing SQLite DB files and user-generated content."
      }
    ]
  },
  10: {
    mcq: [
      {
        id: 1,
        topic: "Provider",
        question: "How does Provider notify widgets of state changes?",
        options: [
          "By directly modifying the widget tree",
          "Using ChangeNotifier with notifyListeners() triggering Consumer/Selector rebuilds",
          "By sending HTTP requests",
          "By polling every frame"
        ],
        correct: 1,
        explanation: "Provider uses ChangeNotifier pattern. Call notifyListeners() to trigger Consumer or Selector widget rebuilds. Built on InheritedWidget to eliminate boilerplate."
      },
      {
        id: 2,
        topic: "Bloc",
        question: "What are the three core components of the BloC pattern?",
        options: [
          "Model, View, Controller",
          "Event, Bloc, State",
          "Action, Reducer, Store",
          "Subject, Observer, Stream"
        ],
        correct: 1,
        explanation: "Bloc consists of: Event (user actions dispatched to Bloc), Bloc (business logic mapping events to states), State (immutable output consumed by UI via BlocBuilder)."
      },
      {
        id: 3,
        topic: "State Management",
        question: "What is a key difference between Provider and Bloc?",
        options: [
          "Provider only works with primitive types",
          "Bloc enforces strict unidirectional data flow with Event/State classes; Provider is simpler with ChangeNotifier",
          "Provider is synchronous only",
          "Bloc is deprecated"
        ],
        correct: 1,
        explanation: "Bloc enforces a strict Event-to-State contract making it more predictable and testable. Provider with ChangeNotifier is simpler but less structured for large apps."
      },
      {
        id: 4,
        topic: "Provider",
        question: "What widget at the top of the tree provides a value using Provider?",
        options: [
          "ChangeNotifierProvider",
          "MultiProvider",
          "Both ChangeNotifierProvider and MultiProvider",
          "ProviderWidget"
        ],
        correct: 2,
        explanation: "Use ChangeNotifierProvider for a single provider, MultiProvider for multiple providers to avoid deeply nested widget trees."
      },
      {
        id: 5,
        topic: "Bloc/Cubit",
        question: "What is a Cubit in the Bloc library?",
        options: [
          "A simplified Bloc that emits states directly from methods without custom events",
          "A widget that rebuilds on bloc state changes",
          "A testing utility",
          "A middleware for side effects"
        ],
        correct: 0,
        explanation: "<strong>Cubit</strong> removes the need for Event classes. Call methods directly on the Cubit to emit states via emit(). Simpler but still provides Bloc library benefits."
      }
    ],
    interview: [
      {
        q: "Compare Provider, Bloc, and Riverpod for Flutter state management. What are the trade-offs?",
        a: "Provider is simple but not compile-time safe. Bloc enforces strict patterns with events/states, highly testable but verbose. Riverpod fixes Provider's issues with compile-time safety, BuildContext independence, and auto-dispose. Choose Provider for simplicity, Bloc for enterprise, Riverpod for modern apps."
      },
      {
        q: "Explain the Bloc pattern: Event, Bloc, State flow. Why use separate event classes?",
        a: "UI dispatches Events to Bloc, Bloc processes them in mapEventToState and emits new States. UI listens via BlocBuilder. Separate events provide audit trail, make testing trivial, enable event transformations (debounce, throttle), and handle async operations orderly."
      },
      {
        q: "What is the difference between context.watch, context.read, and context.select in Provider?",
        a: "watch<T>() subscribes to changes and rebuilds. read<T>() returns value without subscribing. select<T,R>() rebuilds only when the selected value changes, preventing unnecessary rebuilds on unrelated property changes."
      }
    ]
  },
  11: {
    mcq: [
      {
        id: 1,
        topic: "MediaQuery",
        question: "Which class provides screen dimensions, orientation, and pixel density?",
        options: [
          "LayoutBuilder",
          "MediaQuery",
          "Platform",
          "DeviceInfo"
        ],
        correct: 1,
        explanation: "<strong>MediaQuery</strong> provides MediaQueryData with screen size, orientation, devicePixelRatio, padding, viewInsets, and platformBrightness via MediaQuery.of(context)."
      },
      {
        id: 2,
        topic: "LayoutBuilder",
        question: "What does LayoutBuilder provide to its builder function?",
        options: [
          "The screen's width and height",
          "The parent widget's BoxConstraints",
          "The device's pixel ratio",
          "The current theme data"
        ],
        correct: 1,
        explanation: "<strong>LayoutBuilder</strong> passes BoxConstraints from the parent widget, not screen size. This enables widgets to adapt to their actual available space."
      },
      {
        id: 3,
        topic: "OrientationBuilder",
        question: "Which widget rebuilds when device orientation changes?",
        options: [
          "MediaQuery",
          "OrientationBuilder",
          "Flexible",
          "Expanded"
        ],
        correct: 1,
        explanation: "<strong>OrientationBuilder</strong> provides orientation to its builder and rebuilds on changes. Useful for switching between portrait and landscape layouts."
      },
      {
        id: 4,
        topic: "Flexible & Expanded",
        question: "What does the flex property determine in Expanded/Flexible widgets?",
        options: [
          "Font size of children",
          "Proportion of available space relative to siblings",
          "Widget opacity",
          "Number of children"
        ],
        correct: 1,
        explanation: "The <strong>flex</strong> property determines proportional space allocation among siblings. Two Expanded widgets with flex 2 and 1 get 2/3 and 1/3 of available space."
      },
      {
        id: 5,
        topic: "Responsive UI",
        question: "Which approach is most effective for building responsive Flutter layouts?",
        options: [
          "Using fixed pixel values",
          "Combining MediaQuery breakpoints, LayoutBuilder, and Flexible/Expanded",
          "Building separate apps per platform",
          "Using only Stack with Positioned"
        ],
        correct: 1,
        explanation: "Use MediaQuery/LayoutBuilder for breakpoints, Flexible/Expanded for proportional sizing. Change widget composition based on constraints rather than just scaling."
      }
    ],
    interview: [
      {
        q: "How does the BoxConstraints flow work in Flutter and how does it differ from CSS?",
        a: "Constraints flow down the tree (parent passes min/max size to child), sizes flow up (child reports size back). Unlike CSS where children can request arbitrary sizes, Flutter's tight constraints model makes layouts deterministic and eliminates undefined behaviors."
      },
      {
        q: "Explain the difference between MediaQuery, LayoutBuilder, and OrientationBuilder.",
        a: "MediaQuery gives screen-wide info for top-level decisions. LayoutBuilder gives parent constraints for widget-level adaptation. OrientationBuilder specifically reacts to portrait/landscape changes."
      },
      {
        q: "How would you build a responsive dashboard with 1 column on phone, 2 on tablet, 3 on desktop?",
        a: "Use LayoutBuilder to get width, define breakpoints (<600px phone, 600-900 tablet, >900 desktop), and change widget composition. Use GridView with different crossAxisCount at each breakpoint or switch between Column/Row layouts."
      }
    ]
  },
  12: {
    mcq: [
      {
        id: 1,
        topic: "ThemeData",
        question: "Where is the main Flutter app theme defined?",
        options: [
          "In each widget's build method",
          "In MaterialApp's theme property using ThemeData",
          "In a separate JSON file",
          "In AndroidManifest.xml"
        ],
        correct: 1,
        explanation: "The theme is set via <code>theme</code> and <code>darkTheme</code> properties of MaterialApp using ThemeData objects defining colorScheme, textTheme, and component themes."
      },
      {
        id: 2,
        topic: "Dark/Light Mode",
        question: "How do you implement dark/light mode switching in Flutter?",
        options: [
          "Creating two separate apps",
          "Providing both theme and darkTheme in MaterialApp, toggling themeMode",
          "Dark mode is automatic and cannot be customized",
          "Using platform channels"
        ],
        correct: 1,
        explanation: "Provide both theme and darkTheme properties, then control via themeMode (ThemeMode.light/dark/system). Store user preference in SharedPreferences."
      },
      {
        id: 3,
        topic: "Text Themes",
        question: "How do you define consistent text styles across your app?",
        options: [
          "Apply TextStyle to each Text widget individually",
          "Define TextTheme in ThemeData with named styles like headlineLarge",
          "Use CSS-like stylesheets",
          "Create a static TextStyle constant"
        ],
        correct: 1,
        explanation: "Define TextTheme in ThemeData once, then use <code>Theme.of(context).textTheme.headlineLarge</code> everywhere for typography consistency."
      },
      {
        id: 4,
        topic: "Dynamic Theme",
        question: "What is Material 3's dynamic color feature?",
        options: [
          "Colors change randomly every frame",
          "Extracts color scheme from user's wallpaper (Android 12+) for personalized theming",
          "Only works on iOS",
          "Requires a paid license"
        ],
        correct: 1,
        explanation: "Material 3 dynamic color extracts colors from the wallpaper via ColorScheme.fromSeed(), generating accessible, harmonious colors that personalize the app experience."
      },
      {
        id: 5,
        topic: "Themes & Styling",
        question: "What is the purpose of the Theme widget used as a descendant of MaterialApp?",
        options: [
          "Replace the application theme entirely",
          "Override specific theme properties for a widget subtree",
          "Create a new theme file on disk",
          "Disable theming"
        ],
        correct: 1,
        explanation: "The <strong>Theme</strong> widget allows local overrides within a subtree using <code>Theme(data: Theme.of(context).copyWith(...), child: ...)</code> without affecting the rest of the app."
      }
    ],
    interview: [
      {
        q: "How does Flutter's Theme system work under the hood with InheritedWidget?",
        a: "Theme is an InheritedWidget holding ThemeData. Theme.of(context) traverses up to find the nearest Theme and registers a dependency. When ThemeData changes, only dependent widgets rebuild. MaterialApp wraps the entire app in a root Theme."
      },
      {
        q: "Compare Material 2 and Material 3 theming in Flutter. What changes with useMaterial3: true?",
        a: "M3 introduces new color scheme roles (primary/secondary/tertiary with containers), dynamic color via ColorScheme.fromSeed(), updated shapes (rounded corners), new typography scale, shadow colors instead of opacity, and M3 navigation bar."
      },
      {
        q: "How would you implement a persistent dark/light mode toggle saved across restarts?",
        a: "Create a ChangeNotifier ThemeProvider with ThemeMode field, initialized from SharedPreferences. Provide via ChangeNotifierProvider. In MaterialApp, set themeMode from provider. On toggle, update mode, notifyListeners(), and save to SharedPreferences."
      }
    ]
  },
  13: {
    mcq: [
      {
        id: 1,
        topic: "REST API",
        question: "Which package is most commonly used for HTTP requests in Flutter?",
        options: [
          "dio",
          "http",
          "flutter_http",
          "Both http and dio are popular"
        ],
        correct: 3,
        explanation: "Both <strong>http</strong> (simple) and <strong>dio</strong> (interceptors, retry, cancelation) are widely used. Dio is preferred for production due to interceptors and better error handling."
      },
      {
        id: 2,
        topic: "FutureBuilder",
        question: "What is FutureBuilder used for in Flutter?",
        options: [
          "Building UI synchronously",
          "Building UI based on Future state (loading, error, data)",
          "Creating new Futures",
          "Caching API responses"
        ],
        correct: 1,
        explanation: "<strong>FutureBuilder</strong> takes a Future and automatically rebuilds for ConnectionState.waiting, hasError, and hasData states. Ideal for simple async operations."
      },
      {
        id: 3,
        topic: "Error Handling",
        question: "How should network errors be handled in Flutter?",
        options: [
          "Ignore errors and show empty screen",
          "Wrap calls in try-catch, catch SocketException/TimeoutException, show user-friendly error",
          "Errors are handled automatically",
          "Use a global error handler that crashes"
        ],
        correct: 1,
        explanation: "Catch specific exceptions (SocketException for no internet, TimeoutException for timeout). Map each to user-friendly messages. Always show meaningful fallback with retry option."
      },
      {
        id: 4,
        topic: "JSON Serialization",
        question: "What is the recommended JSON serialization approach for production Flutter apps?",
        options: [
          "Manual Map/dynamic types",
          "Code generation with json_serializable and build_runner",
          "Using CSV format",
          "JSON is not supported"
        ],
        correct: 1,
        explanation: "<strong>json_serializable</strong> with build_runner generates type-safe serialization code. Handles nested objects, custom key names, and eliminates manual decoding errors."
      },
      {
        id: 5,
        topic: "API Integration",
        question: "What is the role of a Dio interceptor?",
        options: [
          "Intercept and modify requests/responses globally (auth headers, logging, retry)",
          "Block all network requests",
          "Render error widgets",
          "Parse JSON automatically"
        ],
        correct: 0,
        explanation: "Dio interceptors provide middleware for adding auth tokens, logging, retry logic, and token refresh. Added via <code>dio.interceptors.add(MyInterceptor())</code>."
      }
    ],
    interview: [
      {
        q: "How would you structure the API layer in a production Flutter app?",
        a: "Use ApiClient (Dio wrapper with interceptors), Model classes (json_serializable), Repository classes (abstract data sources), and Service classes. Follow Repository Pattern: UI -> Bloc/Provider -> Repository -> DataSource for testability."
      },
      {
        q: "Explain how to handle loading, error, and success states when fetching API data.",
        a: "Define a sealed/freezed state class (initial, loading, data, error). Emit states from Bloc/Provider. Render different widgets: shimmer for loading, content for data, error card with retry for errors."
      },
      {
        q: "What is the Repository pattern and how does it benefit Flutter apps?",
        a: "Repository abstracts data sources (API, cache, database). Benefits: UI doesn't know data origin, easy testing with mocks, centralized caching strategies, consistent error handling, and swappable data sources."
      }
    ]
  },
  14: {
    mcq: [
      {
        id: 1,
        topic: "Firebase Auth",
        question: "Which Firebase service handles user authentication?",
        options: [
          "Cloud Firestore",
          "Firebase Authentication",
          "Firebase Realtime Database",
          "Firebase Storage"
        ],
        correct: 1,
        explanation: "<strong>Firebase Authentication</strong> provides email/password, phone, Google, Apple, and social auth. Manages tokens, sessions, and multi-factor authentication."
      },
      {
        id: 2,
        topic: "Cloud Firestore",
        question: "What type of database is Cloud Firestore?",
        options: [
          "Relational SQL database",
          "NoSQL document database with realtime listeners",
          "Key-value cache",
          "Graph database"
        ],
        correct: 1,
        explanation: "<strong>Cloud Firestore</strong> is a NoSQL document database with realtime snapshot listeners, offline persistence, automatic scaling, and compound queries."
      },
      {
        id: 3,
        topic: "Firebase Storage",
        question: "What is Firebase Cloud Storage primarily used for?",
        options: [
          "User authentication data",
          "Storing large files like images and videos",
          "Running server-side code",
          "Push notifications"
        ],
        correct: 1,
        explanation: "<strong>Cloud Storage</strong> stores user-generated content (images, videos). Features resumable uploads, file metadata, and Auth/Security Rules integration."
      },
      {
        id: 4,
        topic: "FCM",
        question: "What is Firebase Cloud Messaging used for?",
        options: [
          "Storing chat messages",
          "Sending push notifications to devices",
          "Remote app configuration",
          "App performance analysis"
        ],
        correct: 1,
        explanation: "<strong>FCM</strong> sends push notifications and data messages at no cost. Handles foreground/background messages, device tokens, and notification display."
      },
      {
        id: 5,
        topic: "Firebase Setup",
        question: "What is the first step to integrate Firebase into Flutter?",
        options: [
          "Install firebase_core and call Firebase.initializeApp()",
          "Create Firestore database directly",
          "Install Android Studio",
          "Download Firebase SDK separately"
        ],
        correct: 0,
        explanation: "Add firebase_core package, create Firebase project, download google-services.json and GoogleService-Info.plist. Call <code>Firebase.initializeApp()</code> before runApp()."
      }
    ],
    interview: [
      {
        q: "How does Cloud Firestore handle realtime data synchronization?",
        a: "Firestore uses snapshot listeners that establish a persistent WebSocket-like connection. Listeners receive initial data then continue listening for changes pushed from the server. The SDK processes changes into QuerySnapshot with added/modified/removed document types."
      },
      {
        q: "How would you structure Firestore security rules for a social media app?",
        a: "Use request.auth for authenticated user, resource.data.userId for ownership. Rule example: <code>match /posts/{postId} { allow read: if true; allow create: if request.auth != null; allow update: if request.auth.uid == resource.data.userId; }</code>."
      },
      {
        q: "Compare Firebase Auth's signInWithPopup vs signInWithRedirect for web vs mobile.",
        a: "On mobile, use platform-native sign-in via signInWithCredential. On web, signInWithPopup opens a popup (may be blocked by browsers), while signInWithRedirect redirects the page (more reliable but disrupts flow)."
      }
    ]
  },
  15: {
    mcq: [
      {
        id: 1,
        topic: "Audio Player",
        question: "Which package is commonly used to play audio files in Flutter?",
        options: [
          "video_player",
          "audioplayers",
          "flutter_audio",
          "soundpool"
        ],
        correct: 1,
        explanation: "<strong>audioplayers</strong> supports audio from URLs, assets, and files. Features play/pause/seek/volume. For advanced features, consider just_audio package."
      },
      {
        id: 2,
        topic: "Video Player",
        question: "Which widget from video_player displays video content?",
        options: [
          "VideoView",
          "VideoPlayer",
          "MediaPlayer",
          "VideoContainer"
        ],
        correct: 1,
        explanation: "The <strong>VideoPlayer</strong> widget renders video, controlled via VideoPlayerController which supports network, asset, and file sources."
      },
      {
        id: 3,
        topic: "Audio/Video",
        question: "How do you handle background audio playback in Flutter?",
        options: [
          "Audio continues by default",
          "Use audio_session package and configure platform-specific background modes",
          "Not possible in Flutter",
          "Use a background isolate"
        ],
        correct: 1,
        explanation: "Background playback needs audio_session package. On Android, foreground service. On iOS, enable Audio background mode. Use just_audio + audio_service for production."
      },
      {
        id: 4,
        topic: "Audio Player",
        question: "How to show an audio playback progress bar with audioplayers?",
        options: [
          "Seeking is not supported",
          "Use onDurationChanged and onPositionChanged callbacks to update a Slider",
          "Use a linear gradient",
          "Handled automatically"
        ],
        correct: 1,
        explanation: "Subscribe to onDurationChanged and onPositionChanged callbacks. Update a Slider widget where max is duration and value is current position."
      },
      {
        id: 5,
        topic: "Video Player",
        question: "What is required to initialize a VideoPlayerController before playback?",
        options: [
          "Nothing, it works immediately",
          "Call controller.initialize() and await it, then call controller.play()",
          "Call controller.prepare()",
          "Call controller.load()"
        ],
        correct: 1,
        explanation: "After creating <code>VideoPlayerController.network(url)</code>, call <code>await controller.initialize()</code> to load and decode the video, then <code>controller.play()</code>."
      }
    ],
    interview: [
      {
        q: "Compare just_audio and audioplayers packages. When would you choose each?",
        a: "just_audio is feature-rich with gapless playback, audio effects, concat sequences, stream APIs, and audio_service integration. audioplayers is simpler for basic sound effects. Choose just_audio for production music/podcast apps, audioplayers for simple UI sounds."
      },
      {
        q: "How do you implement a custom video player UI with seek bar and fullscreen?",
        a: "Use VideoPlayerController.network() in a StatefulWidget. Overlay GestureDetector for controls on VideoPlayer widget. Use VideoProgressIndicator or Slider for seek. Toggle fullscreen with system overlays or a dedicated route."
      },
      {
        q: "Explain background audio playback challenges on iOS vs Android.",
        a: "Android requires foreground service with notification. iOS needs Audio background mode capability. Use audio_service package to abstract platform differences, manage media notifications, and handle interruptions (calls, other audio)."
      }
    ]
  },
  16: {
    mcq: [
      {
        id: 1,
        topic: "Maps Integration",
        question: "Which package provides the official Google Maps widget for Flutter?",
        options: [
          "flutter_map",
          "google_maps_flutter",
          "mapbox_gl",
          "location"
        ],
        correct: 1,
        explanation: "<strong>google_maps_flutter</strong> provides the GoogleMap widget with markers, polylines, camera controls. Requires Google Cloud API key."
      },
      {
        id: 2,
        topic: "Location",
        question: "Which package gets the device's current location?",
        options: [
          "google_maps_flutter",
          "location",
          "geolocator",
          "Both location and geolocator"
        ],
        correct: 3,
        explanation: "Both <strong>location</strong> and <strong>geolocator</strong> provide location access. geolocator adds geocoding, placemarks, and distance calculation."
      },
      {
        id: 3,
        topic: "Markers",
        question: "How do you add custom markers to a GoogleMap?",
        options: [
          "Markers are added automatically",
          "Create Marker objects with markerId, position, icon, add to markers Set",
          "Via Google Cloud Console",
          "Custom markers not supported"
        ],
        correct: 1,
        explanation: "Pass a <code>Set<Marker></code> to GoogleMap's markers property. Each Marker needs unique MarkerId and LatLng. Custom icons via BitmapDescriptor."
      },
      {
        id: 4,
        topic: "Google Maps",
        question: "What is required before using google_maps_flutter?",
        options: [
          "Google Cloud billing account and Maps API key",
          "Paid Flutter license",
          "Apple Developer account",
          "Physical Android device"
        ],
        correct: 0,
        explanation: "Requires Google Cloud billing account with Maps SDK enabled and API key configured in AndroidManifest.xml and AppDelegate."
      },
      {
        id: 5,
        topic: "Maps",
        question: "How do you programmatically move the camera on a GoogleMap?",
        options: [
          "Camera moves automatically with GPS",
          "Use GoogleMapController's animateCamera() or moveCamera() with CameraUpdate",
          "Drag CameraPosition directly",
          "Call map.moveTo()"
        ],
        correct: 1,
        explanation: "Obtain GoogleMapController from onMapCreated callback. Use <code>animateCamera(CameraUpdate.newLatLng(latLng))</code> for smooth movement or <code>moveCamera()</code> for instant."
      }
    ],
    interview: [
      {
        q: "How do you handle location permissions for Google Maps on Android and iOS?",
        a: "Android: declare ACCESS_FINE_LOCATION and ACCESS_COARSE_LOCATION in manifest, request runtime permissions via geolocator/permission_handler. iOS: add NSLocationWhenInUseUsageDescription to Info.plist. Handle denied permissions gracefully with Settings redirect."
      },
      {
        q: "How would you implement marker clustering for a map with thousands of points?",
        a: "Use google_maps_cluster_manager package. At low zoom, group nearby markers into clusters showing count. As user zooms in, clusters break apart. Maintains performance with 10,000+ points by reducing marker count."
      },
      {
        q: "Compare Google Maps and flutter_map (OpenStreetMap). When would you use each?",
        a: "Google Maps provides satellite, street view, routing, place search but requires billing. flutter_map is free, offline-capable with OpenStreetMap, no API key needed but lacks routing and place search. Choose Google Maps for navigation apps, flutter_map for offline/cost-sensitive apps."
      }
    ]
  },
  17: {
    mcq: [
      {
        id: 1,
        topic: "AdMob Setup",
        question: "Which package provides Google AdMob integration for Flutter?",
        options: [
          "firebase_admob",
          "google_mobile_ads",
          "admob_flutter",
          "flutter_ads"
        ],
        correct: 1,
        explanation: "<strong>google_mobile_ads</strong> is the official Google AdMob plugin supporting banner, interstitial, rewarded, and native ads."
      },
      {
        id: 2,
        topic: "Banner Ads",
        question: "What widget displays a loaded banner ad in Flutter?",
        options: [
          "BannerAdWidget",
          "BannerAd",
          "AdWidget",
          "AdBanner"
        ],
        correct: 2,
        explanation: "The <strong>AdWidget</strong> widget displays any loaded ad. Pass the loaded BannerAd instance to AdWidget. Must have constrained parent dimensions."
      },
      {
        id: 3,
        topic: "Interstitial Ads",
        question: "Which statement is true about interstitial ads?",
        options: [
          "Small banner at screen top",
          "Full-screen ads at natural transition points",
          "Play audio in background",
          "Displayed automatically"
        ],
        correct: 1,
        explanation: "Interstitials are full-screen ads shown between app sections/levels. Pre-load with InterstitialAd.load(), show with show(). Higher eCPM than banners."
      },
      {
        id: 4,
        topic: "Rewarded Ads",
        question: "How do rewarded video ads work?",
        options: [
          "Users pay to watch",
          "Users watch voluntarily and receive in-app rewards",
          "Play automatically without interaction",
          "iOS only"
        ],
        correct: 1,
        explanation: "Users opt-in to watch a video for rewards (coins, extra lives). Grant reward via onUserEarnedReward callback. Best user experience among ad formats."
      },
      {
        id: 5,
        topic: "AdMob",
        question: "Why use test ad unit IDs during development?",
        options: [
          "Test ads load faster",
          "Real IDs cause invalid traffic risking account suspension",
          "Required by Google Play policy",
          "Test ads earn more revenue"
        ],
        correct: 1,
        explanation: "Using real ad IDs during testing generates invalid traffic which can lead to AdMob account suspension. Use Google-provided test IDs during development."
      }
    ],
    interview: [
      {
        q: "Explain the lifecycle of a BannerAd in Flutter using google_mobile_ads.",
        a: "Create BannerAd with ad unit ID, size, and listeners. Call load(). On onAdLoaded, pass to AdWidget. Ad auto-refreshes every 60s. Call dispose() for cleanup. AdWidget needs constrained dimensions or throws layout error."
      },
      {
        q: "Compare banner, interstitial, and rewarded ads for user experience and monetization.",
        a: "Banners: low eCPM, least intrusive. Interstitials: high eCPM, disruptive - use sparingly. Rewarded: highest eCPM, best UX because opt-in. New apps should start with banners and rewarded ads, add interstitials cautiously based on retention."
      },
      {
        q: "How does the AdMob ad request and auction process work?",
        a: "When calling ad.load(), SDK sends request with ad unit ID, device info, targeting parameters to Google's ad servers. A real-time auction runs among advertisers. Winning ad is returned and cached. Failed requests provide LoadAdError with details for debugging."
      }
    ]
  },
  18: {
    mcq: [
      {
        id: 1,
        topic: "Android Build",
        question: "Which command generates a release APK for Android?",
        options: [
          "flutter build apk",
          "flutter build appbundle",
          "flutter release apk",
          "flutter deploy android"
        ],
        correct: 0,
        explanation: "<strong>flutter build apk</strong> generates a release APK. For Play Store, use <strong>flutter build appbundle</strong> (AAB) for optimized per-device APKs reducing size by 30-50%."
      },
      {
        id: 2,
        topic: "App Signing",
        question: "What is the purpose of Android app signing?",
        options: [
          "Encrypt app data at rest",
          "Verify developer identity and app integrity",
          "Compress APK size",
          "Enable in-app purchases"
        ],
        correct: 1,
        explanation: "App signing verifies developer identity via certificate and ensures the APK hasn't been tampered with. Google Play requires signing. Use Play App Signing for key management."
      },
      {
        id: 3,
        topic: "App Store",
        question: "What is required before publishing an iOS app to the App Store?",
        options: [
          "Google Play Developer account",
          "Apple Developer Program ($99/year) and Distribution Certificate",
          "Physical iPhone",
          "Mac running Windows"
        ],
        correct: 1,
        explanation: "Requires Apple Developer Program ($99/year), Distribution Certificate, provisioning profile. Build with flutter build ios, archive in Xcode, upload to App Store Connect."
      },
      {
        id: 4,
        topic: "Web Hosting",
        question: "Which command builds a Flutter web app for deployment?",
        options: [
          "flutter build web",
          "flutter deploy web",
          "flutter build html",
          "flutter run web --release"
        ],
        correct: 0,
        explanation: "<strong>flutter build web</strong> generates optimized HTML, JS, and assets in build/web. Deploy to Firebase Hosting, Vercel, Netlify, or GitHub Pages."
      },
      {
        id: 5,
        topic: "Publishing",
        question: "What is the recommended distribution format for Google Play Store?",
        options: [
          "APK file",
          "Android App Bundle (AAB)",
          "ZIP archive",
          "Dart script"
        ],
        correct: 1,
        explanation: "<strong>Android App Bundle (AAB)</strong> is the required format for Google Play. It generates optimized APKs per device configuration, reducing download size significantly."
      }
    ],
    interview: [
      {
        q: "Explain the Android app release process from Flutter to Google Play Store.",
        a: "Create keystore with keytool, configure signing in key.properties and build.gradle. Run flutter build appbundle for AAB. Upload to Play Console, set up store listing, screenshots, and pricing. Distribute through Internal Testing -> Closed Alpha -> Open Beta -> Production."
      },
      {
        q: "Compare Play App Signing vs self-signing for Android apps. Which is better?",
        a: "Play App Signing (recommended): Google manages the release key, you upload with an upload key. If upload key is lost, you can reset it. Self-signing: you manage the keystore yourself. Losing it means you cannot publish updates. Play App Signing is safer."
      },
      {
        q: "What steps are needed to publish a Flutter iOS app to the App Store?",
        a: "Join Apple Developer Program ($99/year). Create App ID and Distribution Certificate in Apple Developer Portal. Set up provisioning profile. Run flutter build ios. Open Runner.xcworkspace in Xcode, configure signing, select Generic iOS Device, Product -> Archive. Upload to App Store Connect, fill metadata, submit for review."
      }
    ]
  }
};
