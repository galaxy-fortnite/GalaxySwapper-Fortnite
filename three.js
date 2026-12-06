class ModelRenderer {
    constructor() {
        this.models = [];
        this.camera = createCamera();
    }

    addModel(model) {
        this.models.push(model);
    }

    render() {
        clearScreen();

        for (const model of this.models) {
            const vertices = model.vertices;

            for (const vertex of vertices) {
                const rotated = rotate(vertex, model.rotation);
                const projected = project(rotated, this.camera);

                drawPoint(projected.x, projected.y);
            }
        }

        requestAnimationFrame(() => this.render());
    }
}