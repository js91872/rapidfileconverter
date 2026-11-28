FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends libreoffice-draw poppler-utils ghostscript gunicorn python3-pil fonts-liberation fonts-dejavu-core && rm -rf /var/lib/apt/lists/*
WORKDIR /srv
COPY worker.py /srv/
USER 65534:65534
EXPOSE 9132
CMD ["gunicorn","--bind","0.0.0.0:9132","--workers","2","--timeout","165","--worker-tmp-dir","/tmp","worker:api"]
