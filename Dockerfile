FROM nginx:1.25.3-alpine

# 安装 bash（或其他你想要的工具）
RUN apk add --no-cache bash

COPY ./build/web-mobile /var/www/html/web-mobile

# 暴露 Nginx 默认的端口
EXPOSE 80

# 默认启动 Nginx，可以根据需求修改，或者不加这一行
CMD ["nginx", "-g", "daemon off;"]