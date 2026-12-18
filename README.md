# moove

An offline weekly planner for tasks, events and focus sessions. Complete your own tasks to earn XP and move from Pawn to King. The planner can run on GitHub Pages without a ChatGPT login or a build step.

## Before moving your plans

If you already use moove, open the copy with your plans and choose **Settings → Export**. Keep the JSON backup somewhere private. The backup includes your tasks, display name and progress. Your old planner and the new address have separate storage.

## Publish from a computer

On GitHub Free, the repository and website will be public. Anyone with the address can run a fresh planner. Only upload the app files from this package. Keep personal backups and credentials out of the repository.

1. Extract the ZIP on your computer. Open the extracted folder containing `index.html`.
2. Sign in at [GitHub](https://github.com/new). Create a new **Public** repository named **moove**. Leave the option to add a README off because this package includes one.
3. In the empty repository, click **uploading an existing file**. If there are files already, use **Add file → Upload files**.
4. Select all the files **inside** the extracted folder and drag them into GitHub. Click **Commit changes**. Check that `index.html` is visible at the top level alongside `app.js` and `planner-sw.js`.
5. Open the repository’s **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select your default branch (usually **main**) and **/(root)**. Click **Save**.
6. Wait for publishing to finish. This can take up to 10 minutes. Return to **Settings → Pages** and click **Visit site**. For a standard personal account the link looks like `https://YOUR-USERNAME.github.io/moove/`. Use the exact link GitHub shows.

## Install on your phone

Open the published **github.io** link in your phone’s browser while connected to the internet. The GitHub repository page and the original private planner are separate addresses.

- **Android in Chrome** — Tap the three-dot menu and choose **Install and create shortcut → Install**. Depending on the version, you may see **Install app** or **Add to Home screen**. You can also use **Install moove** in the planner’s settings when available.
- **iPhone in Safari** — Tap **Share**, either directly or from the page menu. Choose **Add to Home Screen**. Turn on **Open as Web App** if shown, then tap **Add**. If the action is missing, use **Edit Actions** at the bottom of the sharing menu.

Launch moove from its new icon while still online. Tap the settings gear and wait for **Ready offline**. To test it, close moove, temporarily switch off Wi-Fi and mobile data, then reopen it from the icon. Turn your connections back on afterward.

## Restore and protect your data

- If you saved a backup, transfer it privately to your phone. From the **new home screen icon**, open **Settings → Restore**, choose the JSON file and confirm. Restore replaces the current copy’s plans, name, rank and settings. It resets a running focus timer. Check your tasks and XP before removing the old shortcut.
- Data stays on this device in this browser or installed app. There is no automatic sync. The app does not send your schedule to GitHub. Export a backup periodically and before clearing website data or switching devices.
- GitHub project sites under the same hostname share a browser origin. Only host trusted code under that hostname. Use a dedicated hostname for stronger isolation.
- If you see the project description instead of the planner, check that `index.html` sits at the top level of your publishing source. If offline setup fails, confirm the site uses HTTPS and that all app files were uploaded with their original names, then reload while online.

## Focus mode

Select **Custom** or tap the idle clock. Enter hours and minutes, or enter all your minutes in the second field. The total can be 1 minute to 24 hours. Pause to take a break or use Reset to change an active duration. Completed sessions count toward Insights.

Turn the phone sideways for the wide layout. Under **Chat apps**, show or hide Discord and Messenger individually. The shortcuts open each service separately and require internet access. The timer works offline.

On devices that support it, use **Float timer** before opening chat. If the browser limits background video, the floating clock may refresh less often. Return to moove for the current time. On compatible Android devices you can also select moove in recent apps, choose **Split screen**, then open your chat app.

## Maintaining this copy

The package is a static website. The manifest and offline worker support a repository subfolder. When updating app files, increase the RELEASE value in `planner-sw.js` and publish all changed files together. Open the app online and reopen after the new worker activates. The bundled font licenses are in `fonts.txt`.

[GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Chrome Help](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en) · [iPhone User Guide](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios)
