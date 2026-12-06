class ModelInspector {
    constructor() {
        this.models = [];
    }

    addModel(name, path, position, rotation, scale) {
        this.models.push({
            name,
            filePath: path,
            position,
            rotation,
            scale,
            loaded: false
        });
    }

    loadModels() {
        for (const model of this.models) {
            model.loaded = checkFileExists(model.filePath);
        }
    }

    showModels() {
        for (const model of this.models) {
            console.log({
                name: model.name,
                path: model.filePath,
                position: model.position,
                rotation: model.rotation,
                scale: model.scale,
                loaded: model.loaded
            });
        }
    }
}

const inspector = new ModelInspector();

inspector.addModel("Character", "./models/character.glb",
    { x: 0, y: 0, z: 0 },
    { x: 0, y: 0, z: 0 },
    { x: 1, y: 1, z: 1 }
);

inspector.addModel("Car", "./models/car.glb",
    { x: 10, y: 0, z: 5 },
    { x: 0, y: 90, z: 0 },
    { x: 1, y: 1, z: 1 }
);

inspector.loadModels();
inspector.showModels();