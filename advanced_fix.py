#!/usr/bin/env python3
"""
Advanced API route syntax fixer targeting specific error patterns
"""

import os
import re
import glob

def fix_specific_patterns(file_path):
    """Fix specific syntax error patterns identified from build output"""
    
    with open(file_path, 'r') as f:
        content = f.read()
    
    original_content = content
    fixes_applied = []
    
    # Fix 1: Broken object declarations like "const where: any = { if (query.role) {"
    pattern1 = r'const\s+(\w+):\s*any\s*=\s*\{\s*if\s*\('
    if re.search(pattern1, content):
        content = re.sub(pattern1, r'const \1: any = {};\n    if (', content)
        fixes_applied.append("Fixed broken object declaration")
    
    # Fix 2: Malformed reduce callback without proper closing
    pattern2 = r'\.reduce\(\(acc,\s*(\w+)\)\s*=>\s*\{([^}]+)\s*return\s+acc\s*\}\s*,\s*\{\}'
    if re.search(pattern2, content):
        content = re.sub(pattern2, r'.reduce((acc, \1) => {\2; return acc; }, {}', content, flags=re.DOTALL)
        fixes_applied.append("Fixed malformed reduce function")
    
    # Fix 3: Incomplete strings with quotes and line breaks
    pattern3 = r'\'([^\']*)\}\s*\n\s*([^\']*)\''
    if re.search(pattern3, content):
        content = re.sub(pattern3, r"'\1 \2'", content, flags=re.MULTILINE)
        fixes_applied.append("Fixed broken string literals")
    
    # Fix 4: Missing closing braces after try-catch blocks
    pattern4 = r'(\}\s*catch\s*\([^)]+\)\s*\{[^}]+\})\s*([^\s}])'
    if re.search(pattern4, content):
        content = re.sub(pattern4, r'\1\n}\n\n\2', content, flags=re.DOTALL)
        fixes_applied.append("Added missing closing braces after try-catch")
    
    # Fix 5: Missing semicolons after const declarations
    pattern5 = r'(const\s+\w+\s*=\s*[^;]+)(\n\s*(?:const|if|return|\/\/))'
    content = re.sub(pattern5, r'\1;\2', content, flags=re.MULTILINE)
    
    # Fix 6: Missing closing braces for function definitions
    lines = content.split('\n')
    fixed_lines = []
    brace_count = 0
    in_export_function = False
    
    for i, line in enumerate(lines):
        if 'export async function' in line:
            in_export_function = True
            brace_count = 0
        
        if in_export_function:
            brace_count += line.count('{') - line.count('}')
        
        fixed_lines.append(line)
        
        # If we hit another export function or end of file, close previous function
        if in_export_function and ('export async function' in line and i > 0):
            if brace_count > 1:  # Previous function not closed
                fixed_lines.insert(-1, '}')
                fixes_applied.append("Added missing function closing brace")
            brace_count = 1  # Reset for new function
        
        # End of file handling
        if i == len(lines) - 1 and in_export_function and brace_count > 0:
            fixed_lines.append('}' * brace_count)
            fixes_applied.append("Added missing closing braces at end of file")
    
    content = '\n'.join(fixed_lines)
    
    # Fix 7: Specific SQL query issues
    if '${startDate GROUP BY' in content:
        content = content.replace('${startDate GROUP BY', '${startDate.toISOString()} GROUP BY')
        fixes_applied.append("Fixed SQL query interpolation")
    
    # Save only if changes were made
    if content != original_content:
        with open(file_path, 'w') as f:
            f.write(content)
        return True, fixes_applied
    
    return False, []

def main():
    """Fix the most problematic API files first"""
    
    # Priority files that showed errors in build output
    priority_files = [
        'src/app/api/admin/dashboard/route.ts',
        'src/app/api/admin/users/[id]/route.ts', 
        'src/app/api/admin/users/route.ts',
        'src/app/api/analytics/route.ts',
        'src/app/api/categories/[id]/route.ts',
        'src/app/api/categories/route.ts'
    ]
    
    print("Fixing priority API files with specific error patterns...")
    
    for file_path in priority_files:
        if os.path.exists(file_path):
            try:
                changed, fixes = fix_specific_patterns(file_path)
                if changed:
                    print(f"✅ {file_path}: {', '.join(fixes)}")
                else:
                    print(f"⏭️  {file_path}: No changes needed")
            except Exception as e:
                print(f"❌ Error fixing {file_path}: {e}")
        else:
            print(f"⚠️  File not found: {file_path}")

if __name__ == "__main__":
    main()