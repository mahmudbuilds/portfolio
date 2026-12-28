let context: AudioContext | null = null;

/** A short key click: a burst of noise over a low knock. */
export function playClick(pitch = 1) {
  try {
    context ??= new AudioContext();
    void context.resume();
    const now = context.currentTime;

    const length = Math.floor(context.sampleRate * 0.03);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 4;
    const noise = context.createBufferSource();
    noise.buffer = buffer;
    const band = context.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 2600 * pitch;
    band.Q.value = 0.9;
    const snap = context.createGain();
    snap.gain.value = 0.22;
    noise.connect(band).connect(snap).connect(context.destination);
    noise.start(now);

    const knock = context.createOscillator();
    knock.frequency.setValueAtTime(190 * pitch, now);
    knock.frequency.exponentialRampToValueAtTime(80, now + 0.05);
    const body = context.createGain();
    body.gain.setValueAtTime(0.14, now);
    body.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    knock.connect(body).connect(context.destination);
    knock.start(now);
    knock.stop(now + 0.08);
  } catch {
    // No audio on this device; the key still works.
  }
}
