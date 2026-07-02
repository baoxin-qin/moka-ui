export type MkTextInputProps = {
    // 是否禁用
    // 默认不禁用
    disabled?: boolean;

    // 输入文本长度范围限制
    // 默认为 min: 0, max: 1024
    maxLength?: number;
    minLength?: number;

    // 空内容占位符
    // 默认内容为: '请输入文本'
    placeholder?: string;

    // 输入框长度
    // 默认为 'medium'
    // tips: 输入框的尺寸是定好的
    // 若输入内容太长，换行显示
    // 若输入内容太多，滚动显示
    size?: 'small' | 'medium' | 'large';
}

export type MkTextInputEmits = {
    (event: 'update', value: string): void;
}