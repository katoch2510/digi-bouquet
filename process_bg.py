import sys
import os
from rembg import remove

artifacts_dir = r"C:\Users\piyus\.gemini\antigravity\brain\f65a3bb0-aa54-405e-92a2-45ec8e681a2b"
out_dir = r"e:\New folder\digi-bouquet\public\flowers"

files = {
    "red_rose": "red_rose_1774237456371.png",
    "sunflower": "sunflower_1774237630772.png",
    "pink_tulip": "pink_tulip_1774237658373.png",
    "white_lily": "white_lily_1774237694012.png",
    "blue_orchid": "blue_orchid_1774237759989.png"
}

if not os.path.exists(out_dir):
    os.makedirs(out_dir)

for name, filename in files.items():
    in_path = os.path.join(artifacts_dir, filename)
    out_path = os.path.join(out_dir, f"{name}.png")
    
    print(f"Processing {name}...")
    try:
        with open(in_path, 'rb') as i:
            with open(out_path, 'wb') as o:
                input_data = i.read()
                output_data = remove(input_data)
                o.write(output_data)
        print(f"Successfully saved to {out_path}")
    except Exception as e:
        print(f"Error processing {name}: {e}")

print("Done processing all images.")
