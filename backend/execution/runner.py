import subprocess
import tempfile
import os
import uuid
import sys

def run_code(language, source_code, test_cases, time_limit=2):
    results = []
    
    if language == 'python':
        results = run_python(source_code, test_cases, time_limit)
    elif language == 'cpp':
        results = run_cpp(source_code, test_cases, time_limit)
    elif language == 'csharp':
        results = run_csharp(source_code, test_cases, time_limit)
    else:
        return [{'status': 'Error', 'message': 'Unsupported language'}]
        
    return results

def run_python(source_code, test_cases, time_limit):
    results = []
    with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False, encoding='utf-8') as f:
        f.write(source_code)
        file_path = f.name
        
    try:
        for tc in test_cases:
            input_data = tc.get('input_data', '')
            expected = tc.get('expected_output', '').strip()
            
            try:
                process = subprocess.run(
                    [sys.executable, file_path],
                    input=input_data,
                    text=True,
                    capture_output=True,
                    timeout=time_limit
                )
                
                if process.returncode != 0:
                    results.append({'tc_id': tc.get('id'), 'status': 'RTE', 'actual_output': process.stderr, 'expected_output': expected, 'input_data': input_data})
                    continue
                    
                actual = process.stdout.strip()
                if actual == expected:
                    results.append({'tc_id': tc.get('id'), 'status': 'AC', 'actual_output': actual, 'expected_output': expected, 'input_data': input_data})
                else:
                    results.append({'tc_id': tc.get('id'), 'status': 'WA', 'actual_output': actual, 'expected_output': expected, 'input_data': input_data})
                    
            except subprocess.TimeoutExpired:
                results.append({'tc_id': tc.get('id'), 'status': 'TLE', 'actual_output': '', 'expected_output': expected, 'input_data': input_data})
    finally:
        if os.path.exists(file_path):
            os.remove(file_path)
            
    return results

def run_cpp(source_code, test_cases, time_limit):
    results = []
    
    unique_id = str(uuid.uuid4())
    temp_dir = tempfile.gettempdir()
    source_path = os.path.join(temp_dir, f"{unique_id}.cpp")
    exec_path = os.path.join(temp_dir, f"{unique_id}.exe")
    
    with open(source_path, 'w', encoding='utf-8') as f:
        f.write(source_code)
        
    # Compile
    try:
        compile_proc = subprocess.run(
            ['g++', source_path, '-o', exec_path],
            capture_output=True,
            text=True
        )
    except FileNotFoundError:
        if os.path.exists(source_path): os.remove(source_path)
        return [{'status': 'Error', 'message': 'Hệ thống chưa cài đặt trình biên dịch C++ (g++). Vui lòng cài đặt MinGW hoặc dùng Python để test.'}]
    
    if compile_proc.returncode != 0:
        if os.path.exists(source_path): os.remove(source_path)
        return [{'status': 'CE', 'message': compile_proc.stderr}]
        
    try:
        for tc in test_cases:
            input_data = tc.get('input_data', '')
            expected = tc.get('expected_output', '').strip()
            
            try:
                process = subprocess.run(
                    [exec_path],
                    input=input_data,
                    text=True,
                    capture_output=True,
                    timeout=time_limit
                )
                
                if process.returncode != 0:
                    results.append({'tc_id': tc.get('id'), 'status': 'RTE', 'actual_output': process.stderr, 'expected_output': expected, 'input_data': input_data})
                    continue
                    
                actual = process.stdout.strip()
                if actual == expected:
                    results.append({'tc_id': tc.get('id'), 'status': 'AC', 'actual_output': actual, 'expected_output': expected, 'input_data': input_data})
                else:
                    results.append({'tc_id': tc.get('id'), 'status': 'WA', 'actual_output': actual, 'expected_output': expected, 'input_data': input_data})
                    
            except subprocess.TimeoutExpired:
                results.append({'tc_id': tc.get('id'), 'status': 'TLE', 'actual_output': '', 'expected_output': expected, 'input_data': input_data})
    finally:
        if os.path.exists(source_path): os.remove(source_path)
        if os.path.exists(exec_path): os.remove(exec_path)
        
    return results

import shutil

def run_csharp(source_code, test_cases, time_limit):
    """
    Chạy code C# bằng cách tạo project .NET Console tạm,
    build ra file .exe rồi chạy từng test case.
    """
    results = []
    
    unique_id = str(uuid.uuid4()).replace('-', '')[:12]
    temp_dir = tempfile.gettempdir()
    project_dir = os.path.join(temp_dir, f"cs_{unique_id}")
    
    try:
        # 1. Tạo project .NET Console
        create_proc = subprocess.run(
            ['dotnet', 'new', 'console', '-o', project_dir, '--force'],
            capture_output=True,
            text=True,
            timeout=30
        )
        
        if create_proc.returncode != 0:
            return [{'status': 'Error', 'message': f'Không thể tạo project C#: {create_proc.stderr}'}]
        
        # 2. Ghi source code của user vào Program.cs
        program_cs = os.path.join(project_dir, 'Program.cs')
        with open(program_cs, 'w', encoding='utf-8') as f:
            f.write(source_code)
        
        # 3. Build project
        build_proc = subprocess.run(
            ['dotnet', 'build', project_dir, '-c', 'Release', '--nologo', '-v', 'q'],
            capture_output=True,
            text=True,
            timeout=30
        )
        
        if build_proc.returncode != 0:
            error_msg = build_proc.stderr or build_proc.stdout
            return [{'status': 'CE', 'message': error_msg}]
        
        # 4. Tìm file executable đã build
        # Trên Windows: bin/Release/net{version}/{project_name}.exe
        release_dir = None
        bin_release = os.path.join(project_dir, 'bin', 'Release')
        if os.path.exists(bin_release):
            for entry in os.listdir(bin_release):
                candidate = os.path.join(bin_release, entry)
                if os.path.isdir(candidate):
                    release_dir = candidate
                    break
        
        if not release_dir:
            return [{'status': 'Error', 'message': 'Không tìm thấy thư mục build output'}]
        
        # Tìm file .exe hoặc .dll trong thư mục build
        project_name = os.path.basename(project_dir)
        exe_path = os.path.join(release_dir, f"{project_name}.exe")
        dll_path = os.path.join(release_dir, f"{project_name}.dll")
        
        if os.path.exists(exe_path):
            run_cmd = [exe_path]
        elif os.path.exists(dll_path):
            run_cmd = ['dotnet', dll_path]
        else:
            return [{'status': 'Error', 'message': 'Không tìm thấy file thực thi sau khi build'}]
        
        # 5. Chạy từng test case
        for tc in test_cases:
            input_data = tc.get('input_data', '')
            expected = tc.get('expected_output', '').strip()
            
            try:
                process = subprocess.run(
                    run_cmd,
                    input=input_data,
                    text=True,
                    capture_output=True,
                    timeout=time_limit
                )
                
                if process.returncode != 0:
                    results.append({
                        'tc_id': tc.get('id'),
                        'status': 'RTE',
                        'actual_output': process.stderr,
                        'expected_output': expected,
                        'input_data': input_data
                    })
                    continue
                
                actual = process.stdout.strip()
                if actual == expected:
                    results.append({
                        'tc_id': tc.get('id'),
                        'status': 'AC',
                        'actual_output': actual,
                        'expected_output': expected,
                        'input_data': input_data
                    })
                else:
                    results.append({
                        'tc_id': tc.get('id'),
                        'status': 'WA',
                        'actual_output': actual,
                        'expected_output': expected,
                        'input_data': input_data
                    })
                    
            except subprocess.TimeoutExpired:
                results.append({
                    'tc_id': tc.get('id'),
                    'status': 'TLE',
                    'actual_output': '',
                    'expected_output': expected,
                    'input_data': input_data
                })
    
    except FileNotFoundError:
        return [{'status': 'Error', 'message': 'Hệ thống chưa cài đặt .NET SDK. Vui lòng cài đặt từ https://dotnet.microsoft.com'}]
    except subprocess.TimeoutExpired:
        return [{'status': 'Error', 'message': 'Quá trình build C# bị timeout'}]
    finally:
        # 6. Dọn dẹp thư mục project tạm
        if os.path.exists(project_dir):
            shutil.rmtree(project_dir, ignore_errors=True)
    
    return results
