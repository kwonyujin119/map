import sys,struct;from train import *
n=Net();n.load_state_dict(torch.load('hood.pt'));n.eval();o=open(sys.argv[1],'wb');L=[m for m in n.c if not isinstance(m,nn.ReLU)];o.write(struct.pack('>i',len(L)//2))
for c,b in zip(L[::2],L[1::2]):
    g=(b.weight/torch.sqrt(b.running_var+b.eps)).detach();w=c.weight.detach()*g[:,None,None];bb=(c.bias.detach()-b.running_mean)*g+b.bias.detach()
    o.write(struct.pack('>4i',c.in_channels,c.out_channels,c.kernel_size[0],c.stride[0]));o.write(w.numpy().astype('>f4').tobytes()+bb.numpy().astype('>f4').tobytes())
f=n.f.weight.detach().numpy()[0];o.write(struct.pack('>i',len(f))+f.astype('>f4').tobytes()+struct.pack('>f',n.f.bias.item()));o.close()
