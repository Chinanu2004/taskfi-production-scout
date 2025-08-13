#!/usr/bin/env python3
"""
Quick fix for broken NextResponse.json patterns
"""

import os

def fix_broken_nextresponse(file_path):
    with open(file_path, 'r') as f:
        content = f.read()
    
    # Fix pattern: NextResponse.json({ error: "message" }\n}\n\n, { status: code });
    # Should be: NextResponse.json({ error: "message" }, { status: code });
    
    lines = content.split('\n')
    fixed_lines = []
    i = 0
    
    while i < len(lines):
        line = lines[i]
        
        # Look for broken NextResponse.json pattern
        if 'NextResponse.json({ error:' in line and line.endswith('}'):
            # This line ends with } but should have more
            # Look ahead for the status part
            if (i + 3 < len(lines) and 
                lines[i + 1] == '}' and 
                lines[i + 2] == '' and 
                lines[i + 3].strip().startswith(', { status:')):
                
                # Reconstruct the correct line
                error_part = line.split('NextResponse.json({ error:')[1].rstrip(' }')
                status_part = lines[i + 3].strip().lstrip(', ')
                fixed_line = f"    return NextResponse.json({{ error:{error_part} }}, {status_part}"
                fixed_lines.append(fixed_line)
                
                # Skip the broken lines
                i += 4
                continue
        
        fixed_lines.append(line)
        i += 1
    
    content = '\n'.join(fixed_lines)
    
    with open(file_path, 'w') as f:
        f.write(content)
    
    print(f"Fixed {file_path}")

# Fix specific files
files_to_fix = [
    'src/app/api/admin/users/[id]/route.ts',
    'src/app/api/analytics/route.ts'
]

for file_path in files_to_fix:
    if os.path.exists(file_path):
        fix_broken_nextresponse(file_path)