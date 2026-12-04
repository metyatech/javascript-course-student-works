# javascript-course-student-works

Published JavaScript course student websites, separate from course content and private assessment data.

Place public works under works/<year>/<studentId>/. Replace each student's published version when a newer submission is approved. The generator selects the nearest index.html (case insensitive), using lexical order for ties. Works without an index have a null entry.

GitHub Pages publishes dist/ and works-index.json. The course site uses the existing Student Works gallery. The generator and layout are based on metyatech/programming-course-student-works.

Run npm test before delivery. Run node scripts/generate-works-index.mjs to generate the publication artifact. No private submissions or grading records belong here.
