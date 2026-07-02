export type MkCardProps = {
    // 卡片是否显示边框线
    // 默认为 true，即显示边框
    border?: boolean;

    // 卡片的标题
    // 默认内容为 '标题'
    title?: string;

    // 标题的对齐方式
    // 默认为 'left'
    align?: 'left' | 'center' | 'right';

    // 标题与正文直接是否绘制虚线分割线
    // 默认为 false，即无分割线
    hr?: boolean;

    // 卡片的内容
    // 每个字符串分量为一个独立段落，对应一个 <p> 标签
    contents?: string[];

    // 卡片底部内容
    // 底部内容固定为右对齐
    footer?: string;

    // 卡片尺寸
    // 默认为 'medium'
    size?: 'small' | 'medium' | 'large';
}

/// MkCard 为展示类的 UI 组件，目前暂时不考虑事件
/**
 * export type MkCardEmits = {
 *     // 期待未来的事件 ...
 * }
 */