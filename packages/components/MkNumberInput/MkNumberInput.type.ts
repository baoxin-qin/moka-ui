export type MkNumberInputProps = {
    // 输入框的值
    // 默认为 0
    modelValue?: number;

    // 是否禁用
    // 默认为 false
    disabled?: boolean;

    // 是否显示增减按钮
    // 默认为 true，即显示
    controls?: boolean;

    // 输入框最小值
    // 默认为 undefined，即无限制
    min?: number;

    // 输入框最大值
    // 默认为 undefined，即无限制
    max?: number;

    // 每次增减的步长
    // 默认为 1
    step?: number;

    // 输入框尺寸
    // 默认为 'medium'
    size?: 'small' | 'medium' | 'large';

    // 占位符
    // 默认为 '请输入数字'
    placeholder?: string;
}

export type MkNumberInputEmits = {
    // 值更新事件（带防抖）
    (event: 'update:modelValue', value: number): void;
    // 输入事件（实时）
    (event: 'input', value: number): void;
}
