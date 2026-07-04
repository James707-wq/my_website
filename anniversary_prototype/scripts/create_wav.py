import wave
import struct

with wave.open('assets/music/placeholder.wav', 'w') as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(22050)
    duration = 1.2
    frames = int(22050 * duration)
    silence = struct.pack('<h', 0)
    f.writeframes(silence * frames)
