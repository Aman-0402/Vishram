// Dev only, not part of the build. Draws every stay by day, at dusk and by night: run `npm run dev`, then in the browser
// console `(await import("/src/home3d/stills.ts")).shoot()` returns [file name, webp data URL] pairs for public/photos/.
import { ROOMS } from "../site";
import { buildModel } from "./build";
import { makeStudio } from "./studio";

/** Keep in step with PHOTO_HOURS in src/shared.tsx. */
const HOURS = [["day", 12.5], ["dusk", 19], ["night", 22]] as const;

export function shoot(size = 900) {
  const studio = makeStudio(true);
  studio.renderer.setPixelRatio(1);
  studio.renderer.setSize(size, size, false);
  const out: [string, string][] = [];
  for (const { id } of ROOMS) {
    for (const [tag, hour] of HOURS) {
      const model = buildModel(id);
      studio.scene.add(model.group);
      studio.setHour(hour, 3);
      model.update(3, hour);
      studio.look(studio.fit(model.radius), model.target, model.azimuth, model.elevation);
      studio.renderer.shadowMap.needsUpdate = true;
      studio.renderer.render(studio.scene, studio.camera);
      out.push([`${id}-${tag}`, studio.renderer.domElement.toDataURL("image/webp", 0.88)]);
      studio.scene.remove(model.group);
      model.dispose();
    }
  }
  studio.dispose();
  return out;
}
