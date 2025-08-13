#!/usr/bin/env python3
"""
Comprehensive script to fix remaining API route syntax errors
"""

import os
import re
import glob

def fix_api_file(file_path):
    """Fix syntax errors in a single API route file"""
    
    with open(file_path, 'r') as f:
        content = f.read()
    
    original_content = content
    
    # Fix 1: Broken NextResponse.json calls with line breaks
    # Pattern: NextResponse.json({}[newline] error: 'message' }, { status: code })
    content = re.sub(
        r'NextResponse\.json\(\{\}\s*\n\s*error:\s*([^}]+)\s*\},\s*\{\s*status:\s*(\d+)\s*\}\)',
        r'NextResponse.json({ error: \1 }, { status: \2 });',
        content,
        flags=re.MULTILINE
    )
    
    # Fix 2: Broken string literals spanning lines  
    # Pattern: 'Text[}][newline] more_text'
    content = re.sub(
        r"'([^']*)\}\s*\n\s*([^']*)'",
        r"'\1 \2'",
        content,
        flags=re.MULTILINE
    )
    
    # Fix 3: Broken assignments with line breaks
    # Pattern: variable =}[newline] value
    content = re.sub(
        r'(\w+\s*=)\}\s*\n\s*(\w+)',
        r'\1 \2',
        content,
        flags=re.MULTILINE
    )
    
    # Fix 4: Missing semicolons after NextResponse.json
    content = re.sub(
        r'(NextResponse\.json\([^)]+\))\s*(\n\s*\})',
        r'\1;\2',
        content,
        flags=re.MULTILINE
    )
    
    # Fix 5: Missing semicolons after session checks
    content = re.sub(
        r'(const session = await getServerSession\(authOptions\))(\s*\n)',
        r'\1;\2',
        content,
        flags=re.MULTILINE
    )
    
    # Fix 6: Incomplete function closing braces
    lines = content.split('\n')
    in_function = False
    brace_count = 0
    
    for i, line in enumerate(lines):
        if 'export async function' in line:
            in_function = True
            brace_count = 0
        
        if in_function:
            brace_count += line.count('{') - line.count('}')
            
            # If we reach the end of file and still in function, add closing brace
            if i == len(lines) - 1 and brace_count > 0:
                lines.append('}' * brace_count)
    
    content = '\n'.join(lines)
    
    # Save only if changes were made
    if content != original_content:
        with open(file_path, 'w') as f:
            f.write(content)
        return True, f"Fixed {file_path}"
    
    return False, f"No changes needed for {file_path}"

def main():
    """Fix all API route files"""
    
    # Find all API route files
    api_files = glob.glob('src/app/api/**/route.ts', recursive=True)
    api_files.extend(glob.glob('src/app/api/**/**/route.ts', recursive=True))
    
    print(f"Found {len(api_files)} API route files")
    
    fixed_count = 0
    
    for file_path in sorted(api_files):
        try:
            changed, message = fix_api_file(file_path)
            if changed:
                fixed_count += 1
            print(message)
        except Exception as e:
            print(f"Error fixing {file_path}: {e}")
    
    print(f"\nSummary:")
    print(f"- Files processed: {len(api_files)}")
    print(f"- Files fixed: {fixed_count}")
    print(f"- Files unchanged: {len(api_files) - fixed_count}")

if __name__ == "__main__":
    main()