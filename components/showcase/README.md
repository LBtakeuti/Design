# デザインコンポーネント掲載ガイド

このディレクトリに実際のデザインコンポーネントを配置してください。

## ディレクトリ構造

```
showcase/
├── buttons/
│   ├── GlassmorphismButton.tsx
│   ├── NeumorphismButton.tsx
│   └── ...
├── cards/
│   ├── GlassmorphismCard.tsx
│   └── ...
├── forms/
│   └── ...
└── animations/
    └── ...
```

## コンポーネント作成ルール

1. 各コンポーネントは独立して動作すること
2. 外部ライブラリの依存は最小限に
3. インタラクティブな要素を含むこと
4. レスポンシブデザインに対応すること

## 例: コンポーネントテンプレート

```tsx
'use client'

import { useState } from 'react'

export default function YourComponent() {
  const [state, setState] = useState(false)
  
  return (
    <div className="your-component">
      {/* Your interactive design here */}
    </div>
  )
}
```

## 権限について

- **Master**: すべての操作が可能
- **Contributor**: コンポーネントの投稿のみ可能
- **Viewer**: 閲覧のみ可能