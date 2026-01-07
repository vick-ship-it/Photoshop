// import { exec } from "child_process";
// import path from "path";

// export async function executeJob(payload) {
//   return new Promise((resolve, reject) => {
//     const psdPath = path.resolve("storage/psd/sample.PSD");
//     const outputPath = path.resolve(
//       `storage/output/output-${Date.now()}.png`
//     );

//     const env = {
//       ...process.env,
//       JOB_DATA: JSON.stringify({
//         psdPath,
//         outputPath
//       })
//     };

//     const cmd = `
// "/Applications/Adobe Photoshop 2026/Adobe Photoshop 2026.app/Contents/MacOS/Adobe Photoshop 2026" \
// -r "${path.resolve("runner/photoshop.jsx")}"
// `;

//     exec(cmd, { env, shell: true }, (err) => {
//       if (err) return reject(err);
//       console.log("✅ Photoshop automation completed");
//       resolve();
//     });
//   });
// }


//////////rough draft//////////

import { exec } from "child_process";
import path from "path";

export async function executeJob(payload) {
  return new Promise((resolve, reject) => {
    const env = {
      ...process.env,
      JOB_DATA: JSON.stringify({
        psdPath: path.resolve("storage/psd/sample.PSD"),
        outputPath: path.resolve(`storage/output/output-${Date.now()}.png`)
      })
    };

    const cmd = `
osascript <<EOF
tell application "Adobe Photoshop 2026"
    activate
    do javascript file "${path.resolve("runner/photoshop.jsx")}"
end tell
EOF
`;

    exec(cmd, { env, shell: true }, (err) => {
      if (err) return reject(err);
      console.log("✅ Photoshop automation completed");
      resolve();
    });
  });
}
