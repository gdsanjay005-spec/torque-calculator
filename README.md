# Torque Calculator

A small, browser-based Mechanical Engineering project. It calculates the magnitude of torque about a pivot using force, distance and angle.

## Run on Windows

1. Keep `index.html` and `torque.js` in the same folder.
2. Double-click `index.html` to open it in your browser.
3. Enter force in newtons, choose a distance unit, and enter the angle in degrees.

No installation or internet connection is needed to run the calculator.

## Example

A force of 100 N applied 0.5 m from the pivot at 90° produces 50 N·m of torque.

The formula is τ = rF sin(θ), where r is the distance in metres and θ is the angle between the position vector and force. The result is a magnitude. The diagram is illustrative and not to scale.

## Files

- `index.html` contains the page, input fields and diagram.
- `torque.js` contains the calculation and updates the page.
- `test.js` checks the calculation using Node.js if installed.

## Run tests

In a terminal opened in this folder, run `node test.js`. Node.js is optional and only needed for these automated tests.

## Put it on GitHub

1. Sign in to GitHub and create a repository named `torque-calculator`.
2. Use **Add file → Upload files** to upload the four project files.
3. Commit the files with a message such as `Add torque calculator`.
4. To show a live version, you can enable GitHub Pages in the repository settings and publish from the branch containing `index.html`. Availability depends on your GitHub plan and repository settings.

Check that files contain no personal information before making a repository public.

## Practice ideas

- Add a second calculation for the force needed to achieve a target torque.
- Explain why torque is zero at 0° and largest at 90°.
- Add a screenshot and a short explanation of your changes to this README.
