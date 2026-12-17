---
title: ["Removing duplicates in Python without losing order", "حذف موارد تکراری در پایتون با حفظ ترتیب"]
description: ["When the first occurrence matters, a dictionary can do more than a set.", "وقتی ترتیب اولین حضور مهم است، دیکشنری می‌تواند از مجموعه کاربردی‌تر باشد."]
date: 2026-12-14
published: true
---
Imagine a list of tags collected from several Markdown files. You want each tag once, in the order you first encountered it. Converting the list to a set removes duplicates but does not guarantee that order.

```python
tags = ["Python", "AI", "Python", "Web"]
unique = list(dict.fromkeys(tags))
print(unique)  # ['Python', 'AI', 'Web']
```

`dict.fromkeys` creates one key per distinct tag. Repeating a key does not move it to the end. Python guarantees insertion order for dictionaries from version 3.7 onward.

## What if the items are dictionaries?

Dictionary keys must be hashable. For a list of records, track a stable identifier instead and keep the first record for each identifier:

```python
by_id = {}
for record in records:
    by_id.setdefault(record["id"], record)
unique = list(by_id.values())
```

Replacing `setdefault` with assignment would keep the last record for each ID, while still ordering the IDs by their first appearance.
