import math
from pathlib import Path
import lameenc

output_path = Path('assets/music/perfect.mp3')
encoder = lameenc.Encoder()
encoder.set_bit_rate(128)
encoder.set_in_sample_rate(22050)
encoder.set_channels(1)
encoder.set_quality(2)

sample_rate = 22050
seconds = 3
samples = []
for i in range(sample_rate * seconds):
    value = int(32767 * 0.15 * math.sin(2 * math.pi * 440 * i / sample_rate))
    samples.append(value)

pcm_bytes = b''.join(int(sample).to_bytes(2, 'little', signed=True) for sample in samples)
mp3_data = encoder.encode(pcm_bytes)
mp3_data += encoder.flush()
output_path.parent.mkdir(parents=True, exist_ok=True)
output_path.write_bytes(mp3_data)
print('created', output_path)
