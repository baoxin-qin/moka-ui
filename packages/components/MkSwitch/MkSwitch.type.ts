export type MkSwitchProps = {
    // 是否选中
    // 默认为 false，即未选中状态
    checked?: boolean;

    // 是否禁用
    // 默认为 false，即启用状态
    disabled?: boolean;

    // 是否显示 label
    // 默认为 true，即显示 label
    // 显示的值为 labelTrue 和 labelFalse 的值
    label?: boolean;

    // 开关状态对应的文本
    // 默认值为 '真'/'假'
    // 该属性表示在开关的左右两侧的 <label> 标签
    labelTrue?: string;
    labelFalse?: string;

    // 开关大小
    // 默认为 'medium'
    size?: 'small' | 'medium' | 'large';
}

export type MkSwitchEmits = {
    (event: 'changeToTrue', e: Event): void;
    (event: 'changeToFalse', e: Event): void;
}