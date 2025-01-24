/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-f814c1de'], (function (workbox) { 'use strict';

  self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
      self.skipWaiting();
    }
  });

  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "images/arrow-left.svg",
    "revision": "224887f6ef9e7246f95d1f2453161295"
  }, {
    "url": "images/Arrow.svg",
    "revision": "6be8a8dc2cfa201b59dcab55ce62d125"
  }, {
    "url": "images/Component-5.svg",
    "revision": "676a02b05300af80b6395555c2cb8304"
  }, {
    "url": "images/Email-Icon.svg",
    "revision": "1e52bc46db438218a2a96f05c701991d"
  }, {
    "url": "images/envelope2.png",
    "revision": "7abb1750f0374872d778b10c67e232d2"
  }, {
    "url": "images/eye-svgrepo-com.svg",
    "revision": "eedb4def2ec3a23d375f37d37327846c"
  }, {
    "url": "images/factory.jpg",
    "revision": "75249a465c2b1b1307d46defcaeef43d"
  }, {
    "url": "images/fav-icon.png",
    "revision": "fb37c94c4108169e43f66b5cd3038296"
  }, {
    "url": "images/fb.png",
    "revision": "5f772a6574e823ede8b6f97007afec09"
  }, {
    "url": "images/Icon-awesome-envelope.png",
    "revision": "7abb1750f0374872d778b10c67e232d2"
  }, {
    "url": "images/Icon-material-location-on.png",
    "revision": "bb552e6bb4d415279a3ade92786d7870"
  }, {
    "url": "images/inst.png",
    "revision": "dd16981f7907c5a0f03628ced0659530"
  }, {
    "url": "images/Location-Icon.svg",
    "revision": "c3bae6b11cc3eb742e24d0ff5e504299"
  }, {
    "url": "images/location.png",
    "revision": "bb552e6bb4d415279a3ade92786d7870"
  }, {
    "url": "images/logo-h.svg",
    "revision": "3257cee301a477714dbfefe5b421b282"
  }, {
    "url": "images/logo.png",
    "revision": "24b170e4896db76fc4480ccdc887df72"
  }, {
    "url": "images/logo.svg",
    "revision": "69cb88b5c543d7d97f5856c793e4faad"
  }, {
    "url": "images/next.png",
    "revision": "2b92c9182d896b0c43edf0e5c864af53"
  }, {
    "url": "images/paper.png",
    "revision": "c20416a2514bf94b4effd8fa966d1ca1"
  }, {
    "url": "images/Phone-Icon.svg",
    "revision": "c1eed65300adf7ecbb3f045b7eef85c8"
  }, {
    "url": "images/phone2.png",
    "revision": "70db1c3cc4e7d5370630189567a70888"
  }, {
    "url": "images/Primeclad_NewLogo.svg",
    "revision": "69cb88b5c543d7d97f5856c793e4faad"
  }, {
    "url": "images/right-arrowsvg.svg",
    "revision": "e75740747214102fc731ed9194a82f1f"
  }, {
    "url": "images/speaker.png",
    "revision": "103fe1212ed2a26a0ddf0f8fb4f17556"
  }, {
    "url": "manifest.json",
    "revision": "9e00d3d643c8e73256f7fe3919d84c13"
  }], {});
  workbox.cleanupOutdatedCaches();

}));
//# sourceMappingURL=sw-dev.js.map
