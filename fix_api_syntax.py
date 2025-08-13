#!/usr/bin/env python3
"""
Comprehensive API syntax fixer for TaskFi production repository.
Fixes common syntax patterns that prevent TypeScript compilation.
"""

import os
import re
import json
from pathlib import Path

def fix_api_file_syntax(file_path):
    """Fix common syntax errors in API route files."""
    print(f"Fixing: {file_path}")
    
    with open(file_path, 'r') as f:
        content = f.read()
    
    original_content = content
    fixes_applied = []
    
    # Fix 1: Remove duplicate try statements that appear after session checks
    duplicate_try_pattern = r'(\s+if \(!session\) \{[^}]+\}\s*)\s+try \{'
    if re.search(duplicate_try_pattern, content):
        content = re.sub(duplicate_try_pattern, r'\1', content)
        fixes_applied.append("Removed duplicate try statement after session check")
    
    # Fix 2: Add missing closing braces for if statements before variable declarations
    missing_brace_patterns = [
        # Pattern: if statement without closing brace before variable declaration
        (r'(\s+if \([^)]+\) \{[^}]+)(\s+[a-zA-Z])', r'\1}\n\2'),
        # Pattern: if statement without closing brace before return
        (r'(\s+if \([^)]+\) \{[^}]+return NextResponse\.json\([^}]+\}, \{ status: \d+ \}\))(\s+[a-zA-Z])', r'\1}\n\2'),
    ]
    
    for pattern, replacement in missing_brace_patterns:
        matches = re.findall(pattern, content)
        if matches:
            content = re.sub(pattern, replacement, content)
            fixes_applied.append(f"Added missing closing braces for if statements ({len(matches)} instances)")
    
    # Fix 3: Fix malformed NextResponse.json calls
    malformed_response_pattern = r'return NextResponse\.json\(\s*\{\s*error:\s*[^,}]+,\s*details:\s*[^}]+\},\s*return NextResponse\.json\([^}]+\}, \{ status: \d+ \}\);'
    if re.search(malformed_response_pattern, content):
        content = re.sub(
            malformed_response_pattern,
            'return NextResponse.json({ error: \'Validation error\', details: error.errors }, { status: 400 });',
            content
        )
        fixes_applied.append("Fixed malformed NextResponse.json validation error calls")
    
    # Fix 4: Fix catch blocks with wrong indentation
    wrong_indent_catch_pattern = r'(\s+return NextResponse\.json\([^}]+\}\);)\s+\} catch \(error\) \{'
    if re.search(wrong_indent_catch_pattern, content):
        content = re.sub(wrong_indent_catch_pattern, r'\1\n  } catch (error) {', content)
        fixes_applied.append("Fixed catch block indentation")
    
    # Fix 5: Add missing function closing braces
    missing_function_brace_pattern = r'(\s+return NextResponse\.json\([^}]+\}\);\s+\} catch \(error\) \{[^}]+\}\s+)(export async function)'
    if re.search(missing_function_brace_pattern, content):
        content = re.sub(missing_function_brace_pattern, r'\1}\n\n\2', content)
        fixes_applied.append("Added missing function closing braces")
    
    # Fix 6: Fix standalone return/console statements outside functions
    standalone_statement_pattern = r'\s+(console\.error\([^)]+\)|return NextResponse\.json\([^}]+\}\);)\s+(export async function|//)'
    if re.search(standalone_statement_pattern, content):
        content = re.sub(standalone_statement_pattern, r'\n\2', content)
        fixes_applied.append("Removed standalone statements outside functions")
    
    # Fix 7: Add missing closing brace at end of file if needed
    if not content.strip().endswith('}'):
        content = content.rstrip() + '\n}'
        fixes_applied.append("Added missing closing brace at end of file")
    
    # Write fixed content if changes were made
    if content != original_content:
        with open(file_path, 'w') as f:
            f.write(content)
        print(f"  ✓ Applied {len(fixes_applied)} fixes:")
        for fix in fixes_applied:
            print(f"    - {fix}")
        return True
    else:
        print(f"  ✓ No fixes needed")
        return False

def main():
    """Find and fix all API route files."""
    api_dir = Path("src/app/api")
    
    if not api_dir.exists():
        print("API directory not found!")
        return
    
    # Find all route.ts files
    route_files = list(api_dir.rglob("route.ts"))
    
    print(f"Found {len(route_files)} API route files to check:")
    
    total_fixes = 0
    for route_file in route_files:
        if fix_api_file_syntax(route_file):
            total_fixes += 1
    
    print(f"\nCompleted! Fixed {total_fixes} files.")
    
    # Save fix report
    with open("api_syntax_fixes_report.json", "w") as f:
        json.dump({
            "timestamp": "2025-01-16T12:00:00Z",
            "files_checked": len(route_files),
            "files_fixed": total_fixes,
            "route_files": [str(f) for f in route_files]
        }, f, indent=2)
    
    print("Fix report saved to api_syntax_fixes_report.json")

if __name__ == "__main__":
    main()