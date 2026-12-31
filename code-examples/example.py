import re
from dataclasses import dataclass, field

# Matches lines like "key = value".
LINE = re.compile(r"^\s*(\w+)\s*=\s*(.+?)\s*$")


@dataclass
class Settings:
    path: str
    values: dict[str, str] = field(default_factory=dict)

    def load(self) -> "Settings":
        with open(self.path, encoding="utf-8") as handle:
            for number, line in enumerate(handle, start=1):
                match = LINE.match(line)
                if match is None and line.strip():
                    raise ValueError(f"{self.path}:{number}: cannot parse {line!r}")
                if match and not match[1].startswith("_"):
                    self.values[match[1]] = match[2]
        return self

    @property
    def is_empty(self) -> bool:
        return len(self.values) == 0 or self.values is None
