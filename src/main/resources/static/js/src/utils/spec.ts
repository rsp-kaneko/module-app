export type SpecItem = {
    id: number;
    title: string;
    content: string;
};

let nextId = 1;

// スペック項目の生成（idは画面上の行識別用で、保存対象外）
export const createSpecItem = (title = "", content = ""): SpecItem => ({
    id: nextId++,
    title,
    content
});

// JSON文字列 → スペック項目
export const parseSpecJson = (specJson?: string | null): SpecItem[] => {
    if (!specJson) return [];
    try {
        const parsed: unknown = JSON.parse(specJson);
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return [];
        return Object.entries(parsed).map(([title, content]) =>
            createSpecItem(title, typeof content === "string" ? content : JSON.stringify(content))
        );
    } catch (error) {
        console.error(error);
        return [];
    }
};

// スペック項目 → JSON文字列（タイトル・内容ともに空の行は除外）
export const toSpecJson = (items: SpecItem[]): string => {
    return JSON.stringify(Object.fromEntries(
        items
            .filter(({title, content}) => title.trim() || content.trim())
            .map(({title, content}) => [title.trim(), content.trim()])
    ));
};
