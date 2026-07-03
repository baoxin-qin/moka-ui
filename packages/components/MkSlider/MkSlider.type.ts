export type MkSliderProps = {
    // 默认值
    // 默认为 0
    defaultValue?: number;

    // 是否禁用
    // 默认值：false
    disabled?: boolean;

    // 滑动范围
    // 默认为 min: 0, max: 10
    // 限定为 min: 0, max: 100
    // 默认步长为 1；步长不允许超过 max
    min?: number;
    max?: number;
    step?: number;

    // 选择器大小
    // 默认值：medium
    size?: 'small' | 'medium' | 'large';
}

export type MkSliderEmits = {
    (event: 'change', value: number): void;
}