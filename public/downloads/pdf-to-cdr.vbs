' Drop a PDF onto this script in Windows Explorer, or run:
' cscript //nologo pdf-to-cdr.vbs "C:\Art\proof.pdf"
Option Explicit
Dim fs, app, doc, source, dest, opts, errCode
Set fs = CreateObject("Scripting.FileSystemObject")
If WScript.Arguments.Count <> 1 Then WScript.Quit 2
source = fs.GetAbsolutePathName(WScript.Arguments(0))
If LCase(fs.GetExtensionName(source)) <> "pdf" Or Not fs.FileExists(source) Then WScript.Quit 2
dest = fs.BuildPath(fs.GetParentFolderName(source), fs.GetBaseName(source) & ".cdr")
If fs.FileExists(dest) Then
    WScript.Echo "A CDR with this name already exists. Rename the PDF or move it into another folder."
    WScript.Quit 3
End If
On Error Resume Next
Set app = CreateObject("CorelDRAW.Application")
If Err.Number <> 0 Then
    WScript.Echo "Install and activate CorelDRAW for Windows before running this conversion."
    WScript.Quit 4
End If
Set doc = app.OpenDocument(source)
If Err.Number <> 0 Then
    WScript.Echo "CorelDRAW could not open the PDF."
    WScript.Quit 5
End If
Set opts = app.CreateStructSaveAsOptions()
' The native SaveAs default is CDR.
doc.SaveAs dest, opts
errCode = Err.Number
If errCode = 0 Then doc.Close
If errCode <> 0 Or Not fs.FileExists(dest) Then
    WScript.Echo "CorelDRAW could not write the CDR."
    WScript.Quit 6
End If
WScript.Echo "Saved " & dest
