# API

Assume zero callers to design the interface. Use real callers to discover obligations.

Write the code you'd want to call before reading the implementation. Try the common path, then a case that needs composition or recovery. Give both designs equally strong types, inference, and defaults.

Compare those snippets with actual usage. When two entry points overlap, find a caller that genuinely needs the distinction. Trace which exported types, wrappers, adapters, and companion packages exist only to bridge the split. Check where lifecycle and error handling land after removing them.

Bring back existing callers to estimate the migration separately.
