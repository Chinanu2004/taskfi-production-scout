#!/usr/bin/env python3
"""
Manual fix for malformed reduce functions
"""

import re
import glob

def fix_reduce_functions(file_path):
    """Fix malformed reduce functions with misplaced return statements"""
    
    with open(file_path, 'r') as f:
        content = f.read()
    
    original_content = content
    
    # Fix malformed reduce pattern: remove "; return acc; }" from object definitions
    # and place them correctly after the object
    pattern = r'(\w+:\s*[^,]+,)\s*;\s*return\s+acc;\s*\}\s*,'
    replacement = r'\1\n          };\n          return acc;\n        }'
    
    # More specific pattern for the exact issue
    content = re.sub(
        r'(\s+)(\w+):\s*([^,]+),\s*;\s*return\s+acc;\s*\}\s*,\s*(\{\}\s*as\s+Record[^)]+\))',
        r'\1\2: \3,\n\1};\n\1return acc;\n\1}, \4',
        content,
        flags=re.MULTILINE
    )
    
    if content != original_content:
        with open(file_path, 'w') as f:
            f.write(content)
        return True
    return False

# Fix the dashboard file specifically
file_path = 'src/app/api/admin/dashboard/route.ts'
if fix_reduce_functions(file_path):
    print(f"Fixed reduce functions in {file_path}")
else:
    print(f"No changes needed for {file_path}")