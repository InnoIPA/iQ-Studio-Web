(function () {
  // site root, found from this script's own location (<root>/assets/js/docs-search.js) so links work from any page depth
  var ROOT = (function () { var el = document.currentScript || document.querySelector('script[src*="docs-search.js"]'); return el && el.src ? el.src.replace(/assets\/js\/[^\/]*$/, '') : ''; })();
  var INDEX = [{"f":"docs/index.html","title":"Starting Guides Overview","group":"Starting Guides","secs":[]},{"f":"docs/starting-guides/q911-quick-start.html","title":"Q911 Quick Start Guide","group":"Starting Guides","secs":[["Overview","#overview"],["What’s in the Box","#box"],["EXEC-Q911 / APEX-A100 Hardware","#hardware"],["Step 1: Prepare Required Items","#step1"],["Step 2: Power On","#step2"],["Step 3: Interact with the System","#step3"],["Default Credentials","#credentials"],["First-Boot Network Setup","#first-boot"],["DP Display","#dp"],["SSH over Ethernet","#ssh"],["ADB over USB Type-C","#adb"],["UART Debug Console","#uart"],["Next Steps","#next-steps"]]},{"f":"docs/starting-guides/q911-image-flashing.html","title":"Q911 Image Flashing Guide","group":"Starting Guides","secs":[["Requirements","#requirements"],["Host Setup (one-time)","#host-setup"],["Install the qdl tool","#install-qdl"],["Set up udev rules","#udev-rules"],["Step 1: Prepare the Board","#step1"],["Step 2: Connect the Target","#step2"],["Step 3: Power On & Verify EDL","#step3"],["Step 4: Flash the Image","#step4"],["Step 5: Normal Boot Mode","#step5"],["Step 6: Boot and Confirm","#step6"],["Troubleshooting","#troubleshooting"],["Reference","#reference"]]},{"f":"docs/starting-guides/windows-flashing.html","title":"Windows Flashing Guide","group":"Starting Guides","secs":[["Requirements","#requirements"],["Host Setup (one-time)","#host-setup"],["Install the qdl tool","#install-qdl"],["Install the QUD driver","#install-qud"],["Verify EDL Mode","#verify-edl"],["Flash the Image","#flash"],["Reference","#reference"]]},{"f":"docs/starting-guides/qualcomm-ota.html","title":"Qualcomm OTA Guide","group":"Starting Guides","secs":[["Core Software Stack & Architecture","#architecture"],["How to Use — Capsule Update","#capsule"],["1. Prepare the .capsule file","#capsule-prepare"],["2. Update the .capsule file","#capsule-update"],["3. Verify the Update","#capsule-verify"],["How to Use — OSTree Update","#ostree"],["1. Prepare & Update the OSTree","#ostree-prepare"],["2. Verify the Update","#ostree-verify"],["Explore Documentation & Resources","#resources"]]},{"f":"docs/avl/vendor-list.html","title":"Approved Vendor List","group":"AVL (Approved Vendor List)","secs":[["Overview","#overview"]]},{"f":"docs/avl/gmsl-camera.html","title":"GMSL Camera","group":"AVL (Approved Vendor List)","secs":[["Supported GMSL Camera Modules","#supported-gmsl-camera-modules"]]},{"f":"docs/avl/mipi-camera.html","title":"MIPI Camera","group":"AVL (Approved Vendor List)","secs":[["Supported MIPI CSI-2 Camera Modules","#supported-mipi-csi-2-camera-modules"]]},{"f":"docs/avl/camera-adapter-boards.html","title":"Camera Adapter Boards","group":"AVL (Approved Vendor List)","secs":[["Supported Camera Adapter Boards","#supported-camera-adapter-boards"]]},{"f":"docs/avl/embedded-peripheral.html","title":"Embedded Peripheral Modules","group":"AVL (Approved Vendor List)","secs":[["LAN, Serial, and CAN Bus Modules","#lan-serial-and-can-bus-modules"],["Wi-Fi / Bluetooth Modules","#wi-fi-bluetooth-modules"]]},{"f":"docs/applications/overview.html","title":"Applications Overview","group":"Applications","secs":[["Overview","#overview"]]},{"f":"docs/applications/iqs-launcher.html","title":"How to Use iqs-launcher","group":"Applications","secs":[["Introduction","#introduction"],["Online Mode","#online-mode"],["Offline Mode","#offline-mode"],["Step 1: Download the Package","#offline-step1"],["Step 2: Transfer the Package","#offline-step2"],["Step 3: Launch the Application","#offline-step3"],["Troubleshooting","#troubleshooting"],["Related","#related"],["Docker Images for Offline Mode","#docker-images"]]},{"f":"docs/applications/iqs-vlm.html","title":"iQS-VLM","group":"Applications","secs":[["Supported Models","#supported-models"],["How to Deploy","#how-to-deploy"],["Supported Versions","#supported-versions"],["What do you need?","#what-you-need"],["How to start?","#how-to-start"],["How to Use","#how-to-use"],["Run the demo","#run-demo"],["Choose a model and backend","#choose-model"],["Stop the demo","#stop-demo"],["Performance","#performance"],["Troubleshooting","#troubleshooting"],["Chat through Open WebUI","#open-webui"],["Reference","#reference"]]},{"f":"docs/applications/iqs-qvadk.html","title":"iQS-QVADK","group":"Applications","secs":[["How to Deploy","#how-to-deploy"],["Supported Versions","#supported-versions"],["What You Need?","#what-you-need"],["How to Start?","#how-to-start"],["How to Use","#how-to-use"],["Switch to Other Applications","#switch-apps"]]},{"f":"docs/applications/iqs-streampipe.html","title":"iQS-Streampipe","group":"Applications","secs":[["How to Deploy","#how-to-deploy"],["Supported Versions","#supported-versions"],["What You Need?","#what-you-need"],["How to Start?","#how-to-start"],["How to Use","#how-to-use"],["How to Change the Custom Model and Video Source","#change-model"],["Known Issue","#known-issue"]]},{"f":"docs/applications/yolov10n.html","title":"YOLOv10n INT8 Inference on GPU and NPU","group":"Applications","secs":[["Jetson AGX Orin","#jetson"],["Platform information","#jetson-platform"],["How to Use","#jetson-use"],["EXMP-Q911","#exmp-q911"],["Supported Versions","#q911-versions"],["Platform information","#q911-platform"],["How to Use","#q911-use"],["Conclusion","#conclusion"]]},{"f":"docs/model-deploy/overview.html","title":"Model Deploy Overview","group":"Model Deploy","secs":[["Overview","#overview"],["Model Selection Guide","#model-selection"],["Get Started","#get-started"]]},{"f":"docs/model-deploy/cv.html","title":"Model Deploy: How to Convert, Optimize, and Perform Inference with Vision Models","group":"Model Deploy","secs":[["Tutorials","#tutorials"],["Related Pages","#related-pages"]]},{"f":"docs/model-deploy/detect.html","title":"Vision Models: Object Detection","group":"Model Deploy","secs":[["Overview","#overview"],["Requirements","#requirements"],["Step 1. Connect Device","#step-1-connect-device"],["Step 2. Clone the Repository and Prepare the Host","#step-2-clone-the-repository-and-prepare-the-host"],["Step 3. Authenticate with Qualcomm AI Hub","#step-3-authenticate-with-qualcomm-ai-hub"],["Step 4. Run the Modes","#step-4-run-the-modes"],["1. QC","#qc"],["2. Eval","#eval"],["3. Test","#test"],["Use iQ-Foundry for More Options","#use-iq-foundry-for-more-options"],["iQ-Foundry Supports: ","#iq-foundry-supports"]]},{"f":"docs/model-deploy/pose.html","title":"Vision Models: Pose Estimation","group":"Model Deploy","secs":[["Overview","#overview"],["Requirements","#requirements"],["Step 1. Connect Device","#step-1-connect-device"],["Step 2. Clone the Repository and Prepare the Host","#step-2-clone-the-repository-and-prepare-the-host"],["Step 3. Authenticate with Qualcomm AI Hub","#step-3-authenticate-with-qualcomm-ai-hub"],["Step 4. Run the Modes","#step-4-run-the-modes"],["1. QC","#qc"],["2. Eval","#eval"],["3. Test","#test"],["Use iQ-Foundry for More Options","#use-iq-foundry-for-more-options"],["iQ-Foundry Supports:","#iq-foundry-supports"]]},{"f":"docs/model-deploy/segment.html","title":"Vision Models: Instance Segmentation","group":"Model Deploy","secs":[["Overview","#overview"],["Requirements","#requirements"],["Step 1. Connect Device","#step-1-connect-device"],["Step 2. Clone the Repository and Prepare the Host","#step-2-clone-the-repository-and-prepare-the-host"],["Step 3. Authenticate with Qualcomm AI Hub","#step-3-authenticate-with-qualcomm-ai-hub"],["Step 4. Run the Modes","#step-4-run-the-modes"],["1. QC","#qc"],["2. Eval","#eval"],["3. Test","#test"],["Use iQ-Foundry for More Options","#use-iq-foundry-for-more-options"],["iQ-Foundry Supports:","#iq-foundry-supports"]]},{"f":"docs/model-deploy/classify.html","title":"Vision Models: Image Classification","group":"Model Deploy","secs":[["Overview","#overview"],["Requirements","#requirements"],["Step 1. Connect Device","#step-1-connect-device"],["Step 2. Clone the Repository and Prepare the Host","#step-2-clone-the-repository-and-prepare-the-host"],["Step 3. Authenticate with Qualcomm AI Hub","#step-3-authenticate-with-qualcomm-ai-hub"],["Step 4. Run the Modes","#step-4-run-the-modes"],["1. QC","#qc"],["2. Eval","#eval"],["3. Test","#test"],["Use iQ-Foundry for More Options","#use-iq-foundry-for-more-options"],["iQ-Foundry Supports:","#iq-foundry-supports"]]},{"f":"docs/model-deploy/iq-foundry-model-selection.html","title":"iQ-Foundry Model Selection Guide","group":"Model Deploy","secs":[["Purpose of This Guide","#purpose"],["Supported Models and Deployment Choices","#supported"],["Which Precision Should You Choose?","#precision"],["Recommendations by Use Case","#use-cases"],["Recommended Selection Process","#process"]]},{"f":"docs/sdks/overview.html","title":"SDKs Overview","group":"SDKs","secs":[["Overview","#overview"]]},{"f":"docs/sdks/iqs-vlm-open-webui.html","title":"iQS-VLM: Chat with the VLM through Open WebUI","group":"SDKs","secs":[["Chat with the VLM","#chat"],["Technical Details","#technical-details"]]},{"f":"docs/sdks/iqs-streampipe.html","title":"iQS-Streampipe: How to Change the Custom Model and Video Source","group":"SDKs","secs":[["Supported Versions","#supported-versions"],["How to Deploy","#how-to-deploy"],["Modify config.json","#modify-config"],["Use a UVC camera","#uvc"],["Known Issue","#known-issue"]]},{"f":"docs/sdks/iqs-qvadk.html","title":"iQS-QVADK: How to Switch and Run the Applications","group":"SDKs","secs":[["How to switch and run","#how-to-switch"],["PPE (default)","#ppe-default"],["Defect detection","#defect-detection"],["PPE with camera","#ppe-with-camera"],["Other applications","#other-apps"]]},{"f":"docs/sdks/geniex.html","title":"GenieX: Run Your Own LLM/VLM on the Platform","group":"SDKs","secs":[["Runtimes","#runtimes"],["Install","#install"],["Use GenieX from the CLI","#use-geniex-from-the-cli"],["Use GenieX as a Server","#use-geniex-as-a-server"],["Use GenieX from Python","#use-geniex-from-python"],["Learn More","#learn-more"],["Copyright and License","#copyright-and-license"]]},{"f":"docs/benchmarks/overview.html","title":"Benchmarks Overview","group":"Benchmarks","secs":[["Overview","#overview"]]},{"f":"docs/benchmarks/multi-stream.html","title":"IQ-9075: iQS-Streampipe Multi-stream Inference","group":"Benchmarks","secs":[["Hardware","#hardware"],["AI model","#ai-model"],["Videos","#videos"],["Results","#results"],["Measurement summary","#measurement-summary"],["Conclusion","#conclusion"],["How to Use","#how-to-use"],["EXMP-Q911","#exmp-q911"],["NVIDIA procedure","#nvidia-procedure"]]},{"f":"docs/benchmarks/multistream-scaling.html","title":"IQ-9075: iQS-QVADK Multi-stream Scaling","group":"Benchmarks","secs":[["Hardware","#hardware"],["AI model","#ai-model"],["Videos","#videos"],["Results","#results"],["Measurement summary","#measurement-summary"],["Conclusion","#conclusion"],["Notes","#notes"],["Known issues","#known-issues"],["How to Use","#how-to-use"],["How to change the config","#how-to-change-the-config"]]},{"f":"docs/benchmarks/perception.html","title":"IQ-9075: Perception AI Benchmark","group":"Benchmarks","secs":[["Platforms Information","#platforms-information"],["Benchmark Results","#benchmark-results"],["Conclusion","#conclusion"],["How to Deploy and Use","#how-to-deploy-and-use"],["EXMP-Q911 (QNN)","#exmp-q911-qnn"],["NVIDIA AGX Orin (TensorRT)","#nvidia-agx-orin-tensorrt"]]},{"f":"docs/benchmarks/iq-foundry-models.html","title":"IQ-9075: iQ-Foundry Model Benchmark","group":"Benchmarks","secs":[["Tasks","#tasks"],["Common Setup","#common-setup"]]},{"f":"docs/benchmarks/iq-foundry-detect.html","title":"IQ-9075: iQ-Foundry Detection Benchmark","group":"Benchmarks","secs":[["Overview","#overview"],["Hardware and Benchmark Environment","#hardware-and-benchmark-environment"],["Hardware","#hardware"],["Benchmark Environment","#benchmark-environment"],["How to Read the Results (Metrics)","#how-to-read-the-results-metrics"],["Benchmark Overview","#benchmark-overview"],["Results","#results"],["LiteRT","#litert"],["ONNX Runtime","#onnx-runtime"],["Conclusion","#conclusion"],["Benchmark and Deploy Your Model","#benchmark-and-deploy-your-model"],["Convert the Model for Deployment","#convert-the-model-for-deployment"],["Evaluate Conversion Accuracy","#evaluate-conversion-accuracy"],["Deploy and Measure Inference Latency","#deploy-and-measure-inference-latency"]]},{"f":"docs/benchmarks/iq-foundry-pose.html","title":"IQ-9075: iQ-Foundry Pose Benchmark","group":"Benchmarks","secs":[["Overview","#overview"],["Hardware and Benchmark Environment","#hardware-and-benchmark-environment"],["Hardware","#hardware"],["Benchmark Environment","#benchmark-environment"],["How to Read the Results (Metrics)","#how-to-read-the-results-metrics"],["Benchmark Overview","#benchmark-overview"],["Results","#results"],["LiteRT","#litert"],["ONNX Runtime","#onnx-runtime"],["Conclusion","#conclusion"],["Benchmark and Deploy Your Model","#benchmark-and-deploy-your-model"],["Convert the Model for Deployment","#convert-the-model-for-deployment"],["Evaluate Conversion Accuracy","#evaluate-conversion-accuracy"],["Deploy and Measure Inference Latency","#deploy-and-measure-inference-latency"]]},{"f":"docs/benchmarks/iq-foundry-segment.html","title":"IQ-9075: iQ-Foundry Segmentation Benchmark","group":"Benchmarks","secs":[["Overview","#overview"],["Hardware and Benchmark Environment","#hardware-and-benchmark-environment"],["Hardware","#hardware"],["Benchmark Environment","#benchmark-environment"],["How to Read the Results (Metrics)","#how-to-read-the-results-metrics"],["Benchmark Overview","#benchmark-overview"],["Results","#results"],["LiteRT","#litert"],["ONNX Runtime","#onnx-runtime"],["Conclusion","#conclusion"],["Benchmark and Deploy Your Model","#benchmark-and-deploy-your-model"],["Convert the Model for Deployment","#convert-the-model-for-deployment"],["Evaluate Conversion Accuracy","#evaluate-conversion-accuracy"],["Deploy and Measure Inference Latency","#deploy-and-measure-inference-latency"]]},{"f":"docs/benchmarks/iq-foundry-classify.html","title":"IQ-9075: iQ-Foundry Classification Benchmark","group":"Benchmarks","secs":[["Overview","#overview"],["Hardware and Benchmark Environment","#hardware-and-benchmark-environment"],["Hardware","#hardware"],["Benchmark Environment","#benchmark-environment"],["How to Read the Results (Metrics)","#how-to-read-the-results-metrics"],["Benchmark Overview","#benchmark-overview"],["Results","#results"],["LiteRT","#litert"],["ONNX Runtime","#onnx-runtime"],["Conclusion","#conclusion"],["Benchmark and Deploy Your Model","#benchmark-and-deploy-your-model"],["Model Requirements","#model-requirements"],["Class Names YAML","#class-names-yaml"],["Convert the Model for Deployment","#convert-the-model-for-deployment"],["Evaluate Conversion Accuracy","#evaluate-conversion-accuracy"],["Deploy and Measure Inference Latency","#deploy-and-measure-inference-latency"]]},{"f":"docs/benchmarks/iq-8275-streampipe.html","title":"IQ-8275: iQS-Streampipe Multi-stream Inference","group":"Benchmarks","secs":[["Hardware","#hardware"],["AI model","#ai-model"],["Videos","#videos"],["Results","#results"],["Measurement method","#measurement-method"],["720P@30FPS","#720p-30fps"],["1080P@30FPS","#1080p-30fps"],["2K@30FPS","#2k-30fps"],["4K@30FPS","#4k-30fps"],["Observations","#observations"],["Conclusion","#conclusion"],["How to Use","#how-to-use"],["IQ-8275 procedure","#iq-8275-procedure"],["NVIDIA Jetson Orin NX 16GB procedure","#nvidia-jetson-orin-nx-16gb-procedure"]]}];
  var ROWS = [];
  INDEX.forEach(function (p) {
    ROWS.push({ kind: 'page', page: p.title, group: p.group, label: p.title, file: p.f, hash: '' });
    p.secs.forEach(function (s) {
      ROWS.push({ kind: 'sec', page: p.title, group: p.group, label: s[0], file: p.f, hash: s[1] });
    });
  });

  var clickedHit = '', open = false, sel = 0, hits = [], el = {}, host = null, lastFocus = null;
  var IS_MAC = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || '');
  var KEY_LABEL = IS_MAC ? '\u2318K' : 'Ctrl K';
  function motion() { return window.IQ_MOTION && window.IQ_MOTION.reduced() ? 'auto' : 'smooth'; }
  var MONO = "'JetBrains Mono',monospace";

  function norm(s) { return (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function score(row, q) {
    var l = norm(row.label), p = norm(row.page), qq = norm(q);
    if (!qq) return row.kind === 'page' ? 2 : 1;
    var terms = qq.split(' '), total = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i]; if (!t) continue;
      var s = 0;
      if (l.indexOf(t) === 0) s = 100;
      else if (l.indexOf(' ' + t) > -1) s = 70;
      else if (l.indexOf(t) > -1) s = 45;
      else if (p.indexOf(t) > -1) s = 22;
      else return -1;
      total += s;
    }
    return total + (row.kind === 'page' ? 12 : 0);
  }
  function search(q) {
    return ROWS.map(function (r) { return { r: r, s: score(r, q) }; })
      .filter(function (x) { return x.s >= 0; })
      .sort(function (a, b) { return b.s - a.s; })
      .slice(0, 26)
      .map(function (x) { return x.r; });
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function css() {
    var cs = getComputedStyle(document.body);
    var m = /rgba?\((\d+),\s?(\d+),\s?(\d+)/.exec(cs.backgroundColor);
    var light = m ? (+m[1] * 0.299 + +m[2] * 0.587 + +m[3] * 0.114) > 140 : false;
    return {
      fg: cs.color,
      panel: light ? '#ffffff' : 'color-mix(in srgb, #ffffff 5%, ' + cs.backgroundColor + ')',
      line: light ? 'rgba(10,20,40,.10)' : 'rgba(255,255,255,.09)',
      faint: light ? 'rgba(20,30,55,.52)' : 'rgba(210,225,255,.48)',
      shadow: light ? '0 34px 70px -30px rgba(10,25,60,.3)' : '0 34px 70px -28px rgba(0,0,0,.72)'
    };
  }

  function build() {
    host = document.createElement('div');
    host.setAttribute('data-docs-search', '');
    host.setAttribute('role', 'dialog');
    host.setAttribute('aria-modal', 'true');
    host.setAttribute('aria-label', 'Search documentation');
    host.style.cssText = 'position:fixed; inset:0; z-index:400; display:none; align-items:flex-start; justify-content:center; padding:11vh 20px 20px';
    host.innerHTML =
      '<div data-bd style="position:absolute; inset:0; background:rgba(4,8,18,.6); backdrop-filter:blur(4px); opacity:0; transition:opacity .18s ease"></div>' +
      '<div data-panel style="position:relative; width:100%; max-width:620px; max-height:72vh; display:flex; flex-direction:column; border-radius:16px; overflow:hidden; opacity:0; transform:translateY(-10px) scale(.985); transition:opacity .2s ease, transform .24s cubic-bezier(.2,1,.3,1)">' +
      '  <div data-inputrow style="display:flex; align-items:center; gap:11px; padding:15px 17px">' +
      '    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="var(--ac)" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path></svg>' +
      '    <input data-input type="text" role="combobox" aria-label="Search guides and sections" aria-expanded="true" aria-controls="docs-search-results" aria-autocomplete="list" placeholder="Search pages and sections\u2026" autocomplete="off" spellcheck="false" style="flex:1; min-width:0; background:none; border:0; outline:none; font:inherit; font-size:15px; letter-spacing:-.01em" />' +
      '    <span data-esc role="button" tabindex="0" aria-label="Close search" style="flex:none; padding:3px 8px; border-radius:6px; font-family:' + MONO + '; font-size:10px; letter-spacing:.04em; cursor:pointer">ESC</span>' +
      '  </div>' +
      '  <div data-results id="docs-search-results" role="listbox" aria-label="Results" style="flex:1; min-height:0; overflow-y:auto; padding:6px 8px 9px"></div>' +
      '  <div data-foot style="display:flex; align-items:center; gap:14px; padding:9px 15px; font-family:' + MONO + '; font-size:9.5px; letter-spacing:.1em; text-transform:uppercase"></div>' +
      '</div>';
    document.body.appendChild(host);
    ['bd', 'panel', 'inputrow', 'input', 'esc', 'results', 'foot'].forEach(function (k) { el[k] = host.querySelector('[data-' + k + ']'); });
    el.bd.addEventListener('click', close);
    el.esc.addEventListener('click', close);
    el.esc.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'Tab') { e.preventDefault(); el.input.focus(); }
    });
    el.input.addEventListener('input', function () { sel = 0; render(); });
    el.input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, hits.length - 1); render(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); render(); }
      else if (e.key === 'Enter') { e.preventDefault(); go(hits[sel]); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'Tab') { e.preventDefault(); }
    });
  }

  function paintChrome() {
    var c = css();
    el.panel.style.background = c.panel;
    el.panel.style.color = c.fg;
    el.panel.style.boxShadow = 'inset 0 0 0 1px ' + c.line + ', ' + c.shadow;
    el.inputrow.style.borderBottom = '1px solid ' + c.line;
    el.input.style.color = c.fg;
    el.esc.style.color = c.faint;
    el.esc.style.boxShadow = 'inset 0 0 0 1px ' + c.line;
    el.foot.style.borderTop = '1px solid ' + c.line;
    el.foot.style.color = c.faint;
    el.foot.innerHTML = '<span>\u2191\u2193 navigate</span><span>\u21b5 open</span><span style="margin-left:auto; color:var(--ac)">' + ROWS.length + ' entries</span>';
  }

  function restyle() {
    Array.prototype.forEach.call(el.results.querySelectorAll('a'), function (a) {
      var on = +a.getAttribute('data-i') === sel;
      a.setAttribute('aria-selected', on ? 'true' : 'false');
      a.style.background = on ? 'color-mix(in srgb, var(--ac) 12%, transparent)' : '';
      a.style.boxShadow = on ? 'inset 0 0 0 1px color-mix(in srgb, var(--ac) 26%, transparent)' : '';
    });
  }
  function render() {
    var c = css();
    hits = search(el.input.value);
    if (sel >= hits.length) sel = Math.max(0, hits.length - 1);
    if (!hits.length) {
      el.results.innerHTML = '<div style="padding:28px 12px; text-align:center; font-size:13px; color:' + c.faint + '">No matches</div>';
      return;
    }
    var html = '', lastGroup = null;
    hits.forEach(function (r, i) {
      if (r.group !== lastGroup) {
        html += '<div style="padding:9px 10px 5px; font-family:' + MONO + '; font-size:8.5px; letter-spacing:.18em; text-transform:uppercase; color:' + c.faint + '">' + esc(r.group) + '</div>';
        lastGroup = r.group;
      }
      var on = i === sel;
      html += '<a data-i="' + i + '" href="#" role="option" aria-selected="' + (on ? 'true' : 'false') + '" style="display:flex; align-items:center; gap:11px; padding:9px 11px; border-radius:9px; text-decoration:none; ' +
        (on ? 'background:color-mix(in srgb, var(--ac) 12%, transparent); box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--ac) 26%, transparent);' : '') + '">' +
        '<span style="flex:none; width:17px; height:17px; display:flex; align-items:center; justify-content:center; color:' + (on ? 'var(--ac)' : c.faint) + '">' +
        (r.kind === 'page'
          ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"></path></svg>'
          : '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h11M4 17h7"></path></svg>') +
        '</span>' +
        '<span style="flex:1; min-width:0"><span style="display:block; font-size:13.5px; font-weight:' + (on ? 600 : 500) + '; line-height:1.3; letter-spacing:-.01em; color:' + (on ? 'var(--ac)' : c.fg) + '; overflow:hidden; text-overflow:ellipsis; white-space:nowrap">' + esc(r.label) + '</span>' +
        (r.kind === 'sec' ? '<span style="display:block; margin-top:2px; font-size:11px; color:' + c.faint + '; overflow:hidden; text-overflow:ellipsis; white-space:nowrap">' + esc(r.page) + '</span>' : '') +
        '</span>' +
        (on ? '<span style="flex:none; font-family:' + MONO + '; font-size:9px; color:var(--ac)">\u21b5</span>' : '') +
        '</a>';
    });
    el.results.innerHTML = html;
    Array.prototype.forEach.call(el.results.querySelectorAll('a'), function (a) {
      a.addEventListener('mouseenter', function () { var n = +a.getAttribute('data-i'); if (n !== sel) { sel = n; restyle(); } });
      a.addEventListener('click', function (e) { e.preventDefault(); go(hits[+a.getAttribute('data-i')]); });
    });
    var cur = el.results.querySelector('a[data-i="' + sel + '"]');
    if (cur) {
      var rt = cur.offsetTop, rb = rt + cur.offsetHeight, vt = el.results.scrollTop, vb = vt + el.results.clientHeight;
      if (rt < vt) el.results.scrollTop = rt - 8;
      else if (rb > vb) el.results.scrollTop = rb - el.results.clientHeight + 8;
    }
  }

  function go(r) {
    if (!r) return;
    var here = decodeURIComponent(location.pathname);
    clickedHit = r.file + (r.hash || '');
    try {
      (window.dataLayer = window.dataLayer || []).push({
        event: 'search_result_click', search_term: (el.input.value || '').trim().slice(0, 50).toLowerCase(),
        result_label: r.label, result_page: r.page, result_group: r.group, result_kind: r.kind,
        result_file: r.file, result_hash: r.hash || '', result_position: hits.indexOf(r) + 1,
        page_path: location.pathname
      });
    } catch (e) {}
    close();
    if (here.slice(-r.file.length - 1) === '/' + r.file) {
      if (!r.hash) { window.scrollTo({ top: 0, behavior: motion() }); return; }
      var t = document.getElementById(r.hash.replace(/^#/, ''));
      if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 88, behavior: motion() });
      history.replaceState(null, '', r.hash);
    } else {
      location.href = ROOT + r.file.split('/').map(encodeURIComponent).join('/') + r.hash;
    }
  }

  function openIt() {
    if (open) return;
    open = true;
    lastFocus = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
    host.style.display = 'flex';
    paintChrome();
    el.input.value = '';
    sel = 0;
    render();
    requestAnimationFrame(function () {
      el.bd.style.opacity = '1';
      el.panel.style.opacity = '1';
      el.panel.style.transform = 'none';
      el.input.focus();
    });
  }
  // GA4 via GTM dataLayer: one site_search per opened search that had a query (term capped at 50 chars).
  function track() {
    try {
      var q = (el.input.value || '').trim();
      if (q) (window.dataLayer = window.dataLayer || []).push({
        event: 'site_search', search_term: q.slice(0, 50).toLowerCase(),
        result_count: hits.length, result_clicked: clickedHit || '(none)'
      });
    } catch (e) {}
    clickedHit = '';
  }
  function close() {
    if (!open) return;
    open = false;
    if (lastFocus && document.contains(lastFocus) && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
    el.bd.style.opacity = '0';
    el.panel.style.opacity = '0';
    el.panel.style.transform = 'translateY(-10px) scale(.985)';
    setTimeout(function () { if (!open) host.style.display = 'none'; }, 200);
  }

  function isTrigger(n) {
    if (!n || n === document.body || !n.getAttribute) return false;
    var cls = typeof n.className === 'string' ? n.className : '';
    if (/gs-search/.test(cls)) return true;
    var txt = (n.textContent || '');
    return txt.length < 40 && /\u2318K|Ctrl K/.test(txt) && n.children && n.children.length > 0 && n.children.length < 5;
  }

  function init() {
    if (document.querySelector('[data-docs-search]')) return;
    build();
    // show the shortcut that actually works on this platform (the nav ships with the Mac label)
    function labelKbd() { Array.prototype.forEach.call(document.querySelectorAll('.iq-search__kbd, .gs-search span, .rwd-search span'), function (k) { if (k.children.length === 0 && (k.classList.contains('iq-search__kbd') || /^(⌘K|Ctrl K)$/.test(k.textContent.trim())) && k.textContent !== KEY_LABEL) k.textContent = KEY_LABEL; }); }
    labelKbd(); setTimeout(labelKbd, 400); setTimeout(labelKbd, 1500);
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); open ? close() : openIt(); }
      else if (e.key === '/' && !open && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') && !(document.activeElement && document.activeElement.isContentEditable)) { e.preventDefault(); openIt(); }
    }, true);
    document.addEventListener('click', function (e) {
      if (open) return;
      var t = e.target;
      for (var i = 0; t && t !== document.body && i < 5; i++, t = t.parentNode) {
        if (isTrigger(t)) { e.preventDefault(); e.stopPropagation(); openIt(); return; }
      }
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();


// Landing on a page with a #section (from search results or a shared link). These pages draw their content after load,
// so the browser's own jump finds nothing; wait for the element, scroll to it, and correct for late layout shifts (images).
(function () {
  var h = location.hash;
  if (!h || h.length < 2) return;
  var tries = 0, lastY = -1, pass = 0;
  function target() { try { return document.querySelector(h); } catch (e) { return null; } }
  function align() {
    var t = target(); if (!t) return false;
    var y = Math.max(0, t.getBoundingClientRect().top + window.scrollY - 88);
    if (Math.abs(y - window.scrollY) > 4) window.scrollTo(0, y);
    lastY = window.scrollY; return true;
  }
  function settle() {
    // layout can still shift while images load: re-align a few times, unless the visitor already scrolled away
    if (pass++ >= 4) return;
    setTimeout(function () { if (Math.abs(window.scrollY - lastY) <= 6) align(); settle(); }, 500);
  }
  (function wait() {
    if (target() && document.body.scrollHeight > window.innerHeight * 1.1) { align(); settle(); return; }
    if (++tries < 80) setTimeout(wait, 100);
  })();
})();
