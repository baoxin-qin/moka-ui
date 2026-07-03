export type MkColorPickerProps = {
    // 默认颜色值（hex 格式，如 #5A8F6E）
    // 默认为 #5A8F6E（项目主题色）
    defaultValue?: string;

    // 是否禁用
    // 默认为 false
    disabled?: boolean;
}

export type MkColorPickerEmits = {
    // 颜色值变化事件
    (event: 'change', value: string): void;
}
