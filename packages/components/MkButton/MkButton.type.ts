export type MkButtonProps = {
    // 按钮是否为块级元素
    // 默认为 false，即内联元素
    block?: boolean;

    // 按钮是否为禁用状态
    // 默认为 false，即启用状态
    disabled?: boolean;

    // 按钮是否为幽灵按钮
    // 默认为 false，即背景非透明
    ghost?: boolean;

    // 按钮形状
    // 默认为 rectangle，即圆角矩形
    shape?: 'rectangle' | 'square' | 'circle' | 'round';

    // 按钮大小
    // 默认为 medium，即中等大小
    size?: 'small' | 'medium' | 'large';

    // 按钮类型
    // 默认为 default，即普通按钮
    type?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'default';

    // 按钮风格
    // 默认为 base，即实心填充按钮
    variant?: 'base' | 'outline' | 'text' | 'dashed' | 'dotted';
}

export type MkButtonEmits = {
    (event: 'click', e: Event): void;
}