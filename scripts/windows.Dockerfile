# Checks that Adda builds for Windows, and leaves adda.exe in the image.
FROM rust:slim-trixie
RUN apt-get update && apt-get install -y --no-install-recommends gcc-mingw-w64-x86-64 && rm -rf /var/lib/apt/lists/* && rustup target add x86_64-pc-windows-gnu
ENV CARGO_BUILD_JOBS=2
WORKDIR /adda
COPY . .
RUN cargo build --release --target x86_64-pc-windows-gnu
