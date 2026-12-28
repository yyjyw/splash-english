# 사진관: 만든 모양을 Blender Cycles 로 찍어 눈으로 확인한다
import bpy, numpy as np, math
from mathutils import Vector
def reset(w=640, h=640, spp=32, sky=(.55, .78, 1.), power=.9, film=False):
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = spp; s.cycles.use_denoising = True; s.render.resolution_x, s.render.resolution_y = w, h
    s.render.film_transparent = film; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.cycles.max_bounces = 5
    W = bpy.data.worlds.new('w'); s.world = W; W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (*sky, 1); W.node_tree.nodes['Background'].inputs[1].default_value = power; return s
def mat(name, rough=.6, coat=0., sheen=0., color=None, emit=0., sss=0., alpha=1., metal=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = coat; b.inputs['Sheen Weight'].default_value = sheen; b.inputs['Metallic'].default_value = metal
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (.05, .02, .01); b.inputs['Subsurface Scale'].default_value = .5
    if color is None: a = m.node_tree.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; m.node_tree.links.new(a.outputs['Color'], b.inputs['Base Color'])
    else: b.inputs['Base Color'].default_value = (*color, 1)
    if emit: b.inputs['Emission Color'].default_value = (*(color or (1, 1, 1)), 1); b.inputs['Emission Strength'].default_value = emit
    b.inputs['Alpha'].default_value = alpha; return m
Y2Z = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]], float)      # 게임(Y 위, +Z 앞) → Blender(Z 위, -Y 앞)
def add(name, v, t, n=None, col=None, m=None, loc=(0, 0, 0)):
    me = bpy.data.meshes.new(name); me.from_pydata((np.asarray(v) @ Y2Z.T).tolist(), [], np.asarray(t).tolist())
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if n is not None: me.normals_split_custom_set_from_vertices((np.asarray(n) @ Y2Z.T).tolist())
    if col is not None: a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[col, np.ones(len(col))].ravel().astype(np.float32))
    o = bpy.data.objects.new(name, me); o.location = loc; bpy.context.scene.collection.objects.link(o)
    if m: me.materials.append(m)
    return o
def sun(rot=(50, 0, 35), e=3.6, ang=8, col=(1, .95, .86)):
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = e; l.angle = math.radians(ang); l.color = col; o = bpy.data.objects.new('sun', l); o.rotation_euler = [math.radians(a) for a in rot]; bpy.context.scene.collection.objects.link(o); return o
def area(loc, at, size, e, col=(1, 1, 1)):
    l = bpy.data.lights.new('area', 'AREA'); l.energy = e; l.size = size; l.color = col; o = bpy.data.objects.new('area', l); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o); return o
def cam(loc, at, lens=60):
    s = bpy.context.scene; c = s.camera
    if not c: d = bpy.data.cameras.new('c'); c = bpy.data.objects.new('c', d); s.collection.objects.link(c); s.camera = c
    c.data.lens = lens; c.location = loc; c.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return c
def shot(path): s = bpy.context.scene; s.render.filepath = path; bpy.ops.render.render(write_still=True)
