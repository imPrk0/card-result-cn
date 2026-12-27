// 统一换行符
const normalizeContent = (value: string): string =>
    value.replace(/\\r\\n|\\n|\\r/g, '\n')
        .replace(/\r\n|\r/g, '\n');

// 解码 UTF-8 编码的 Base64 / Base64 URL
const decodeBase64 = (value: string): string | void => {
    try {
        const normalized: string = value
            .replace(/-/g, '+')
            .replace(/_/g, '/');

        const bytes = Uint8Array.from(
            atob(normalized),
            (char) => char.charCodeAt(0),
        );

        return new TextDecoder('utf-8', {
            fatal: true,
        }).decode(bytes);
    } catch (error) {
        return void 0;
    }
};

// 解析并验证候选内容
const parseContent = (value: unknown, base64 = false): string | void => {
    if ('string' !== typeof value) return void 0;

    const decoded = base64
        ? decodeBase64(value)
        : value;

    if (decoded === undefined) return void 0;

    const content = normalizeContent(decoded);

    return 0 < content.trim().length
        ? content
        : void 0;
}

export const useContent = (body?: MaybeRefOrGetter<{ cb64?: unknown; c?: unknown; } | void>) => {
    const route = useRoute();

    return computed<string>((): string => {
        const requestBody = toValue(body);

        return (
            parseContent(route.query.cb64, true) ??
            parseContent(route.query.c) ??
            parseContent(requestBody?.cb64, true) ??
            parseContent(requestBody?.c) ??
            ''
        );
    });
};

export const useContentOrder = (body?: MaybeRefOrGetter<{ ob64?: unknown; o?: unknown; } | void>) => {
    const route = useRoute();

    return computed<string | void>((): string | void => {
        const requestBody = toValue(body);

        return (
            parseContent(route.query.ob64, true) ??
            parseContent(route.query.o) ??
            parseContent(requestBody?.ob64, true) ??
            parseContent(requestBody?.o) ??
            void 0
        );
    });
};
