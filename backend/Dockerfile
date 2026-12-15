# syntax=docker/dockerfile:1.9
ARG KC_VERSION=2.2.1
FROM ghcr.io/kitconcept/core-builder:${KC_VERSION} AS builder

# Install dependencies
RUN --mount=type=cache,target=/root/.cache \
    --mount=type=bind,source=uv.lock,target=uv.lock \
    --mount=type=bind,source=pyproject.toml,target=pyproject.toml \
    uv sync \
        --locked \
        --no-dev \
        --no-group test \
        --group container \
        --no-install-project

COPY . /src
WORKDIR /src

# Install package
RUN --mount=type=cache,target=/root/.cache \
    uv sync \
        --locked \
        --no-dev \
        --no-group test \
        --group container \
        --no-editable

# Move skeleton files to /app
RUN <<EOT
    mv /app_skeleton/* /app
    rmdir /app_skeleton
    mv scripts/create_site.py /app/scripts/create_site.py
EOT

# Compile translation files
RUN <<EOT
    /app/bin/python /compile_mo.py
EOT

FROM ghcr.io/kitconcept/core-prod:${KC_VERSION}

LABEL maintainer="Plone Foundation <admins@plone.org>" \
      org.label-schema.name="2025.ploneconf.org-backend" \
      org.label-schema.description="Plone Conference 2025 backend image." \
      org.label-schema.vendor="Plone Foundation"

# Copy the pre-built `/app` directory to the runtime container
# and change the ownership to user app and group app in one step.
COPY --from=builder --chown=500:500 /app /app

RUN <<EOT
    ln -s /data /app/var
    chown -R 500:500 /data
EOT
