export type MkRadioProps = {
    // 是否选中
    // 默认为 false，即不选中
    checked?: boolean;

    // 是否禁用
    disabled?: boolean;

    // 对应的标签文本
    // 默认是 '单选'
    label?: string;

    // 单选框形状
    // 默认为 'square'，即正方形
    shape?: 'circle' | 'square';

    // 单选尺寸
    // 默认为 'medium'
    size?: 'small' | 'medium' | 'large';

    // 该选项对应的值，固定为 number 类型
    // 默认为 0
    value?: number;
}

export type MkRadioGroupProps = {
    // 单选框组的值数组
    values?: number[];
}

export type MkRadioEmits = {
    (event: 'change', e: Event): void;
}

/// MkRadioGroup 严格来说是 MkRadio 的组合，其本身不承载事件，由各个 MkRadio 单独触发