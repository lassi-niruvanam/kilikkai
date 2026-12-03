import { expect } from "aegir/chai";
import { obtenir } from "@constl/utils-tests";
import { கிளிக்கை } from "../மூலம்/குறியீட்டு.ts";
import {
  முறைமை_குறியீடு_நெடுவரிசை_குறியீடு,
  முறைமை_வகை_நெடுவரிசை_குறியீடு,
  முறைமை_ஒருங்குறி_குறியீடு_நெடுவரிசை_குறியீடு,
  முறைமை_குறிகள்_நெடுவரிசை_குறியீடு,
  முறைமை_அடுக்குக்குறி_நெடுவரிசை_குறியீடு,
  முறைமை_அடிமானங்கள்_நெடுவரிசை_குறியீடு,
  முறைமை_பிரிப்பு_நெடுவரிசை_குறியீடு,
} from "../மூலம்/மாறிலிகள்.js";
import { asn, créerConstellationsTest } from "./கருவிகள்.js";
import type { Oublier } from "@constl/interface";
import type { முறைமை_தகவல்_வரிசை } from "../மூலம்/கிளி.js";
import type { Constellation } from "@constl/ipa";

describe("கிளிக்கை", function () {
  let என்_கிளிக்கை: கிளிக்கை;
  let constls: Constellation[];
  let fermer: Oublier;

  before(async () => {
    ({ constls, fermer } = await créerConstellationsTest({ n: 1 }));
    என்_கிளிக்கை = new கிளிக்கை({ விண்மீன்: constls[0] });
  });
  after(async () => {
    if (fermer) await fermer();
  });

  it("தகவல்களைப் பரிந்துயையு", async () => {
    const பரிந்துரை: முறைமை_தகவல்_வரிசை = {
      [முறைமை_குறியீடு_நெடுவரிசை_குறியீடு]: "புதிய முறைமை",
      [முறைமை_வகை_நெடுவரிசை_குறியீடு]: "இடஞ்சார்",
      [முறைமை_குறிகள்_நெடுவரிசை_குறியீடு]: "01234567890",
    };
    await என்_கிளிக்கை.பரிந்துரையு(பரிந்துரை);

    const முறைமைகள் = await obtenir<string[]>(({ si }) =>
      asn(
        என்_கிளிக்கை.முறைமைகளை_பின்பற்று({
          செ: si((x) => {console.log(x); return !!x?.includes("புதிய முறைமை")}),
        }),
      ),
    );
    console.log("ici 2")
    expect(முறைமைகள்).to.include("புதிய முறைமை");
  });
});
