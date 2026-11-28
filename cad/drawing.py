"""Read vector drawings with ezdxf. Run with the drawing interpreter."""
from pathlib import Path
import sys
import ezdxf
from ezdxf import units
from ezdxf.addons.drawing import Frontend, RenderContext, config, layout, svg
from ezdxf.addons.hpgl2 import api as hpgl


def to_svg(kind, source):
    if kind == "hpgl":
        data = source.read_bytes()
        if b"\x1b%" not in data:
            data = b"\x1b%0B" + data
        return hpgl.to_svg(data)
    drawing = ezdxf.readfile(source)
    modelspace = drawing.modelspace()
    target = svg.SVGBackend()
    settings = config.Configuration(background_policy=config.BackgroundPolicy.OFF,
                                    color_policy=config.ColorPolicy.BLACK)
    Frontend(RenderContext(drawing), target, config=settings).draw_layout(modelspace)
    scale = units.conversion_factor(drawing.units, units.MM) if drawing.units else 1
    return target.get_string(layout.Page(0, 0), settings=layout.Settings(scale=scale, fit_page=False))


if __name__ == "__main__":
    result = to_svg(sys.argv[1], Path(sys.argv[2]))
    if not result or "<path" not in result:
        raise ValueError("No supported drawing paths.")
    Path(sys.argv[3]).write_text(result)
