# Lektor neuronowy – skąd są pliki

Głos neuronowy działa w całości w przeglądarce telefonu (Web Worker + WebAssembly). Pliki w tym katalogu:

| Plik | Co to jest | Licencja |
|---|---|---|
| `pl_PL-mc_speech-medium.onnx`, `pl_PL-gosia-medium.onnx`, `pl_PL-darkman-medium.onnx` | polskie głosy [Piper](https://github.com/rhasspy/piper) (jakość *medium*, 22 050 Hz), dotrenowane z głosu en_US lessac. Wagi zapisane jako float16 (rachunki nadal w float32), żeby plik był o połowę mniejszy – brzmienie praktycznie bez zmian. | dane nagrań: CC0 ([MC Speech](https://www.kaggle.com/datasets/czyzi0/the-mc-speech-dataset), [voice-datasets](https://github.com/OHF-Voice/voice-datasets)) |
| `piper_phonemize.js`, `.wasm`, `.data` | zamiana tekstu na głoski: [piper-phonemize](https://github.com/rhasspy/piper-phonemize) skompilowany do WebAssembly ([piper-wasm](https://github.com/diffusion-studio/piper-wasm)); dane espeak-ng ograniczone do języka polskiego | MIT; zawiera [espeak-ng](https://github.com/espeak-ng/espeak-ng) – GPL-3.0 (kod źródłowy pod linkiem) |
| `ort.wasm.min.js`, `ort-wasm-simd.wasm` | [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) 1.18.0 | MIT |
| `worker.js` | część Dartomatu: pobiera głos, trzyma go w pamięci przeglądarki, syntezuje mowę | jak cała aplikacja |
