FitForge — adult fitness planner / वयस्कों के लिए फिटनेस प्लानर
Serve this directory with python3 -m http.server 3000 --bind 127.0.0.1
Open http://127.0.0.1:3000 in a modern browser. No build or API keys required.
The separate FitForge.html bundle embeds all runtime assets.
Photo processing uses MediaPipe Pose Landmarker Lite from Google (Apache 2.0).
https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task
Only relative shoulder height in the frame is compared. No diagnosis or body fat estimation.
Plan generation uses fixed rules, limited Hindi/English keyword matching and estimated Indian meal prices. Sample menus are not prescriptions.
Local storage contains plan inputs, notes, scan category and weight logs, not photo bytes. Clear in Progress on shared devices.

Workout planner
Open /#sample for an example. Use the week selector to see progression.
Training times include a five-minute warm-up and cool-down and are estimates.
Choose one or two focus areas. Selecting a third replaces the oldest choice.
Exercise figures are original animated SVG schematics. Reduced motion starts paused.
Medical concerns require qualified review. These are general adult exercise templates.
Build the standalone file from the parent folder with node bundle.cjs.
Run node check.cjs and node verify.cjs with Playwright and Chromium installed
and the docs folder served at http://localhost:3000.
