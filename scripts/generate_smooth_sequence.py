import os
import cv2
import numpy as np
from PIL import Image

def generate_frames(input_dir, output_dir, steps_per_gap=8):
    """
    Interpolates between 10 keyframes using dense inverse search optical flow.
    steps_per_gap=8 means 7 in-between frames per gap.
    9 gaps * 8 steps = 72 transitions -> 73 total frames.
    """
    os.makedirs(output_dir, exist_ok=True)
    
    # 1. Load the 10 keyframes
    keyframe_paths = [os.path.join(input_dir, f"frame_{i:03d}.png") for i in range(1, 11)]
    for p in keyframe_paths:
        if not os.path.exists(p):
            raise FileNotFoundError(f"Missing keyframe: {p}")
    
    keyframes = [cv2.imread(p) for p in keyframe_paths]
    h, w = keyframes[0].shape[:2]
    print(f"Loaded 10 keyframes ({w}x{h}). Generating with {steps_per_gap} steps per interval...")
    
    # Precompute coordinate grid for cv2.remap
    y_coords, x_coords = np.mgrid[0:h, 0:w].astype(np.float32)
    
    # DIS Optical Flow configured for high spatial accuracy
    dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    dis.setFinestScale(0)
    dis.setGradientDescentIterations(25)
    dis.setVariationalRefinementIterations(10)
    
    all_frames = []
    
    for k in range(len(keyframes) - 1):
        im1 = keyframes[k]
        im2 = keyframes[k + 1]
        
        # Add the start keyframe
        if k == 0:
            all_frames.append(im1)
            
        print(f"Processing gap {k+1}->{k+2} (Keyframe {k+1} to {k+2})...")
        
        # Grayscale for optical flow
        g1 = cv2.cvtColor(im1, cv2.COLOR_BGR2GRAY)
        g2 = cv2.cvtColor(im2, cv2.COLOR_BGR2GRAY)
        
        flow_01 = dis.calc(g1, g2, None)
        flow_10 = dis.calc(g2, g1, None)
        
        # Generate in-between frames for t = 1/steps_per_gap ... (steps_per_gap - 1)/steps_per_gap
        for step in range(1, steps_per_gap):
            t = float(step) / float(steps_per_gap)
            
            # Smooth cosine ease for natural cinematic deceleration/acceleration
            # or linear parameterization
            map1_x = (x_coords - t * flow_01[..., 0]).astype(np.float32)
            map1_y = (y_coords - t * flow_01[..., 1]).astype(np.float32)
            warp1 = cv2.remap(im1, map1_x, map1_y, interpolation=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
            
            map2_x = (x_coords + (1.0 - t) * flow_10[..., 0]).astype(np.float32)
            map2_y = (y_coords + (1.0 - t) * flow_10[..., 1]).astype(np.float32)
            warp2 = cv2.remap(im2, map2_x, map2_y, interpolation=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
            
            # Bi-directional alpha blend
            interp = cv2.addWeighted(warp1, 1.0 - t, warp2, t, 0)
            all_frames.append(interp)
            
        all_frames.append(im2)
    
    total_count = len(all_frames)
    print(f"Total interpolated sequence length: {total_count} frames.")
    
    # Save both WebP (high performance web delivery) and PNG (compatibility)
    for idx, frame in enumerate(all_frames, start=1):
        frame_name = f"frame_{idx:03d}"
        webp_path = os.path.join(output_dir, f"{frame_name}.webp")
        png_path = os.path.join(output_dir, f"{frame_name}.png")
        
        # Save WebP at Q92
        cv2.imwrite(webp_path, frame, [cv2.IMWRITE_WEBP_QUALITY, 92])
        # Save PNG with fast compression
        cv2.imwrite(png_path, frame, [cv2.IMWRITE_PNG_COMPRESSION, 3])
        
        if idx % 10 == 0 or idx == total_count:
            print(f"Saved {idx}/{total_count} frames: {frame_name}.webp & {frame_name}.png")

    print("All frames successfully generated and saved!")

if __name__ == "__main__":
    src_dir = os.path.join("public", "assets", "robot-sequence")
    backup_dir = os.path.join("public", "assets", "robot-sequence", "original_10")
    
    # Make backup of original 10 keyframes if not exists
    os.makedirs(backup_dir, exist_ok=True)
    for i in range(1, 11):
        orig = os.path.join(src_dir, f"frame_{i:03d}.png")
        bak = os.path.join(backup_dir, f"frame_{i:03d}.png")
        if os.path.exists(orig) and not os.path.exists(bak):
            import shutil
            shutil.copy2(orig, bak)
    
    # Generate into a temporary staging dir first, then copy over
    staging_dir = os.path.join("public", "assets", "robot-sequence-staging")
    generate_frames(backup_dir, staging_dir, steps_per_gap=8)
