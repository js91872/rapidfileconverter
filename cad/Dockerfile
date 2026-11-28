FROM debian:bookworm-slim
ENV DEBIAN_FRONTEND=noninteractive PYTHONDONTWRITEBYTECODE=1 \
    OPENSKP_PYTHON=/opt/cad/bin/python CAD_DRAWING_PYTHON=/opt/cad/bin/python \
    QT_QPA_PLATFORM=offscreen OPENBLAS_NUM_THREADS=1
RUN apt-get update && apt-get install -y --no-install-recommends \
    freecad-python3 python3-venv python3-pip util-linux inkscape asymptote \
    texlive-latex-extra texlive-fonts-recommended texlive-plain-generic ghostscript \
    && python3 -m venv --system-site-packages /opt/cad \
    && /opt/cad/bin/pip install --no-cache-dir ezdxf==1.4.5 openskp==1.5.0 \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --no-create-home --system --uid 10002 cad
WORKDIR /opt/service
COPY worker.py server.py drawing.py obj_skp.py ./
USER cad
EXPOSE 9172
CMD ["/usr/bin/python3", "server.py"]
