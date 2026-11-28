' Drop one CDR on this script, or pass its path to cscript.exe.
Option Explicit
Dim fs, app, doc, source, dest, errCode
Set fs = CreateObject("Scripting.FileSystemObject")
If WScript.Arguments.Count <> 1 Then WScript.Quit 2
source = fs.GetAbsolutePathName(WScript.Arguments(0))
If LCase(fs.GetExtensionName(source)) <> "cdr" Or Not fs.FileExists(source) Then WScript.Quit 2
dest = fs.BuildPath(fs.GetParentFolderName(source), fs.GetBaseName(source) & ".pdf")
If fs.FileExists(dest) Then
    WScript.Echo "A PDF with this name already exists. Rename the CDR or choose another folder."
    WScript.Quit 3
End If
On Error Resume Next
Set app = CreateObject("CorelDRAW.Application")
If Err.Number <> 0 Then
    WScript.Echo "CorelDRAW for Windows is required."
    WScript.Quit 4
End If
Set doc = app.OpenDocument(source)
If Err.Number <> 0 Then WScript.Quit 5
doc.PublishToPDF dest
errCode = Err.Number
doc.Close
If errCode <> 0 Or Not fs.FileExists(dest) Then WScript.Quit 6
WScript.Echo "Saved " & dest
