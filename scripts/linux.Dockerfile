# Tests Sofa on Linux, once headless and once in a real window:
#   docker build -t sofa-linux -f scripts/linux.Dockerfile . && docker run --rm --shm-size=512m sofa-linux
FROM rust:slim-trixie
RUN apt-get update && apt-get install -y --no-install-recommends chromium openbox xvfb xauth ffmpeg curl unzip ca-certificates imagemagick \
 && curl -fsSL https://bun.sh/install | bash && rm -rf /var/lib/apt/lists/*
ENV PATH="/root/.bun/bin:${PATH}" CARGO_BUILD_JOBS=2
WORKDIR /sofa
COPY . .
RUN cargo build
CMD ["sh", "scripts/linux-test.sh"]
