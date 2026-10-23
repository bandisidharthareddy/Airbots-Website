import os
import glob
import cv2
import numpy as np

def generate_20_frames(input_dir, output_dir):
    os.makedirs(output_dir, exist_ok=True)
    
    # 1. Load the 10 original keyframes
    keyframe_paths = [os.path.join(input_dir, f"frame_{i:03d}.png") for i in range(1, 11)]
    for p in keyframe_paths:
        if not os.path.exists(p):
            raise FileNotFoundError(f"Missing keyframe: {p}")
            
    keyframes = [cv2.imread(p) for p in keyframe_paths]
    h, w = keyframes[0].shape[:2]
    print(f"Loaded 10 keyframes ({w}x{h}). Generating 20 punchy frames...")
    
    # Precompute coordinate grid for cv2.remap
    y_coords, x_coords = np.mgrid[0:h, 0:w].astype(np.float32)
    
    # DIS Optical Flow configured for high spatial accuracy
    dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    dis.setFinestScale(0)
    dis.setGradientDescentIterations(25)
    dis.setVariationalRefinementIterations(10)
    
    frames_20 = []
    
    for k in range(len(keyframes) - 1):
        im1 = keyframes[k]
        im2 = keyframes[k + 1]
        
        # Add keyframe k
        frames_20.append(im1)
        
        print(f"Interpolating midpoint for gap {k+1}->{k+2}...")
        g1 = cv2.cvtColor(im1, cv2.COLOR_BGR2GRAY)
        g2 = cv2.cvtColor(im2, cv2.COLOR_BGR2GRAY)
        
        flow_01 = dis.calc(g1, g2, None)
        flow_10 = dis.calc(g2, g1, None)
        
        t = 0.5
        map1_x = (x_coords - t * flow_01[..., 0]).astype(np.float32)
        map1_y = (y_coords - t * flow_01[..., 1]).astype(np.float32)
        warp1 = cv2.remap(im1, map1_x, map1_y, interpolation=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        
        map2_x = (x_coords + (1.0 - t) * flow_10[..., 0]).astype(np.float32)
        map2_y = (y_coords + (1.0 - t) * flow_10[..., 1]).astype(np.float32)
        warp2 = cv2.remap(im2, map2_x, map2_y, interpolation=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        
        midpoint = cv2.addWeighted(warp1, 0.5, warp2, 0.5, 0)
        frames_20.append(midpoint)
        
    # Append final keyframe 10 (frame 19)
    frames_20.append(keyframes[-1])
    # Append frame 20 as resting hold of keyframe 10
    frames_20.append(keyframes[-1])
    
    print(f"Total frames generated: {len(frames_20)}.")
    
    # Remove old frames beyond 20 from output_dir
    for old_file in glob.glob(os.path.join(output_dir, "frame_*.webp")) + glob.glob(os.path.join(output_dir, "frame_*.png")):
        base = os.path.basename(old_file)
        try:
            num = int(base.replace("frame_", "").split(".")[0])
            if num > 20:
                os.remove(old_file)
        except ValueError:
            pass

    # Save frames 001 to 020 in WebP and PNG
    for idx, frame in enumerate(frames_20, start=1):
        frame_name = f"frame_{idx:03d}"
        webp_path = os.path.join(output_dir, f"{frame_name}.webp")
        png_path = os.path.join(output_dir, f"{frame_name}.png")
        
        cv2.imwrite(webp_path, frame, [cv2.IMWRITE_WEBP_QUALITY, 92])
        cv2.imwrite(png_path, frame, [cv2.IMWRITE_PNG_COMPRESSION, 3])
        print(f"Saved {frame_name}.webp & {frame_name}.png")
        
    print("Done! Exactly 20 frames created.")

if __name__ == "__main__":
    backup_dir = os.path.join("public", "assets", "robot-sequence", "original_10")
    if not os.path.exists(backup_dir):
        backup_dir = os.path.join("ASSETS", "ScrollMotionHeroASSETDS")
    target_dir = os.path.join("public", "assets", "robot-sequence")
    generate_20_frames(backup_dir, target_dir)
